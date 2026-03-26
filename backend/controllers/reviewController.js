const Review = require('../models/Review');
const Service = require('../models/Service');

// @desc    Create a review
// @route   POST /api/reviews
// @access  Private
const createReview = async (req, res) => {
  const { serviceId, rating, comment } = req.body;

  try {
    // Check if service exists
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    // Check if user already reviewed this service
    const existingReview = await Review.findOne({
      service: serviceId,
      user: req.user._id,
    });

    if (existingReview) {
      return res.status(400).json({ message: 'You have already reviewed this service' });
    }

    // Create review
    const review = await Review.create({
      service: serviceId,
      user: req.user._id,
      rating,
      comment,
    });

    // Update service's rating stats
    await updateServiceRating(serviceId);

    res.status(201).json(review);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get reviews for a service
// @route   GET /api/reviews/service/:serviceId
// @access  Public
const getServiceReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ service: req.params.serviceId })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Helper function to update service's average rating and review count
const updateServiceRating = async (serviceId) => {
  try {
    const reviews = await Review.find({ service: serviceId });
    if (reviews.length === 0) {
      await Service.findByIdAndUpdate(serviceId, {
        averageRating: 0,
        reviewCount: 0,
      });
    } else {
      const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
      const averageRating = totalRating / reviews.length;
      const reviewCount = reviews.length;

      await Service.findByIdAndUpdate(serviceId, {
        averageRating,
        reviewCount,
      });
    }
  } catch (error) {
    console.error(error);
  }
};

module.exports = {
  createReview,
  getServiceReviews,
};