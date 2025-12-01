const express = require('express');
const router = express.Router();
const { getPatronHistory, getAllOrders } = require('../controllers/reportController');
const { protect, authorize } = require('../middleware/auth');

// Patron view
router.get('/patron-history', protect, getPatronHistory);

// Manager/Admin view with filters
router.get('/all-orders', protect, authorize('Manager', 'Admin'), getAllOrders);

module.exports = router;
