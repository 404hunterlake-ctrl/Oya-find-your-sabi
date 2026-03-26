const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  sabi: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  images: {
    type: [String], // URLs to service images
    default: []
  },
  // Location for service (could be more complex, but for simplicity)
  location: {
    type: String,
    required: true
  },
  // Average rating (will be updated from reviews)
  averageRating: {
    type: Number,
    default: 0
  },
  // Number of reviews
  reviewCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Service', serviceSchema);