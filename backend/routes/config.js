const express = require('express');
const router = express.Router();
const {
  getConfig,
  getConfigByKey,
  createConfig,
  updateConfig,
  deleteConfig
} = require('../controllers/configController');
const { protect, authorize } = require('../middleware/auth');

// Public: GET all configs (for dropdowns)
router.get('/', getConfig);
router.get('/:key', protect, authorize('Manager', 'Admin'), getConfigByKey);

// Protected: only Manager/Admin can modify configs
router.post('/', protect, authorize('Manager', 'Admin'), createConfig);
router.put('/:key', protect, authorize('Manager', 'Admin'), updateConfig);
router.delete('/:key', protect, authorize('Manager', 'Admin'), deleteConfig);

module.exports = router;
