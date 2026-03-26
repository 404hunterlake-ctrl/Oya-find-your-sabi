const express = require('express');
const {
  getServices,
  getServicesByCategory,
  getServiceById,
  createService,
  updateService,
  deleteService,
} = require('../controllers/serviceController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.route('/').get(getServices).post(protect, createService);
router.route('/category/:category').get(getServicesByCategory);
router
  .route('/:id')
  .get(getServiceById)
  .put(protect, updateService)
  .delete(protect, deleteService);

module.exports = router;