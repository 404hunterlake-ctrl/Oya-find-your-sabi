const Booking = require('../models/Booking');
const Service = require('../models/Service');
const User = require('../models/User');

// @desc    Create a booking
// @route   POST /api/bookings
// @access  Private (Client only)
const createBooking = async (req, res) => {
  const { serviceId, date, timeSlot } = req.body;

  try {
    // Check if service exists
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    // Check if the user is a client
    if (req.user.role !== 'client') {
      return res.status(401).json({ message: 'Not authorized as a client' });
    }

    // Create booking
    const booking = await Booking.create({
      client: req.user._id,
      sabi: service.sabi,
      service: serviceId,
      date,
      timeSlot,
      price: service.price,
      // Escrow and payment status start as pending/held
      escrowStatus: 'held',
      paymentStatus: 'pending',
    });

    res.status(201).json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get user's bookings (for client or sabi)
// @route   GET /api/bookings
// @access  Private
const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      $or: [{ client: req.user._id }, { sabi: req.user._id }],
    })
      .populate('client', 'name')
      .populate('sabi', 'name')
      .populate('service', 'title description price')
      .sort({ date: -1 });

    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('client', 'name email')
      .populate('sabi', 'name email')
      .populate('service', 'title description price');

    if (booking) {
      // Check if the user is involved in the booking
      if (
        booking.client._id.toString() === req.user._id.toString() ||
        booking.sabi._id.toString() === req.user._id.toString()
      ) {
        res.json(booking);
      } else {
        res.status(401).json({ message: 'Not authorized to view this booking' });
      }
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update booking status (e.g., confirm, complete, cancel)
// @route   PUT /api/bookings/:id
// @access  Private (Client or Sabi, depending on action)
const updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if the user is involved in the booking
    const isClient = booking.client._id.toString() === req.user._id.toString();
    const isSabi = booking.sabi._id.toString() === req.user._id.toString();

    if (!isClient && !isSabi) {
      return res.status(401).json({ message: 'Not authorized to update this booking' });
    }

    // Only allow certain updates based on role and current status
    const { status, escrowStatus, paymentStatus } = req.body;

    // If updating status
    if (status) {
      // Only client can cancel, only sabi can confirm/complete? Let's define:
      // - Client can cancel if pending
      // - Sabi can confirm if pending
      // - Sabi can mark as completed if confirmed
      // For simplicity, we'll allow the involved party to update if they are part of the booking
      // In a real app, you'd have more specific rules.
      booking.status = status;
    }

    // If updating escrow status (typically handled by system, but for mock we allow)
    if (escrowStatus) {
      booking.escrowStatus = escrowStatus;
    }

    // If updating payment status (typically handled by payment gateway)
    if (paymentStatus) {
      booking.paymentStatus = paymentStatus;
    }

    const updatedBooking = await booking.save();
    res.json(updatedBooking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createBooking,
  getUserBookings,
  getBookingById,
  updateBooking,
};