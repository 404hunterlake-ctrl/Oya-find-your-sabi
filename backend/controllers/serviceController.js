const Service = require('../models/Service');
const User = require('../models/User');

// @desc    Get all services
// @route   GET /api/services
// @access  Public
const getServices = async (req, res) => {
  try {
    const services = await Service.find().populate('sabi', 'name');
    res.json(services);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get services by category
// @route   GET /api/services/category/:category
// @access  Public
const getServicesByCategory = async (req, res) => {
  try {
    const services = await Service.find({ category: req.params.category }).populate('sabi', 'name');
    res.json(services);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get service by ID
// @route   GET /api/services/:id
// @access  Public
const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id).populate('sabi', 'name');
    if (service) {
      res.json(service);
    } else {
      res.status(404).json({ message: 'Service not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create a service
// @route   POST /api/services
// @access  Private (Sabi only)
const createService = async (req, res) => {
  const { title, description, category, price, location, images } = req.body;

  try {
    const service = await Service.create({
      title,
      description,
      category,
      price,
      sabi: req.user._id,
      location,
      images: images || [],
    });

    res.status(201).json(service);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update a service
// @route   PUT /api/services/:id
// @access  Private (Sabi only)
const updateService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (service) {
      // Check if the service belongs to the current user
      if (service.sabi.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized to update this service' });
      }

      service.title = req.body.title || service.title;
      service.description = req.body.description || service.description;
      service.category = req.body.category || service.category;
      service.price = req.body.price || service.price;
      service.location = req.body.location || service.location;
      if (req.body.images) service.images = req.body.images;

      const updatedService = await service.save();
      res.json(updatedService);
    } else {
      res.status(404).json({ message: 'Service not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete a service
// @route   DELETE /api/services/:id
// @access  Private (Sabi only)
const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (service) {
      // Check if the service belongs to the current user
      if (service.sabi.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized to delete this service' });
      }

      await service.remove();
      res.json({ message: 'Service removed' });
    } else {
      res.status(404).json({ message: 'Service not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getServices,
  getServicesByCategory,
  getServiceById,
  createService,
  updateService,
  deleteService,
};