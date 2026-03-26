const express = require('express');
const { createReview, getServiceReviews } = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.route('/').post(protect, createReview);
router.route('/service/:serviceId').get(getServiceReviews);

module.exports = router;