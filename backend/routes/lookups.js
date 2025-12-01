const express = require('express');
const router = express.Router();
const {
  getLookups,
  createLookup,
  updateLookup,
  deleteLookup
} = require('../controllers/lookupController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getLookups);
router.post('/', protect, authorize('Manager', 'Admin'), createLookup);
router.put('/:id', protect, authorize('Manager', 'Admin'), updateLookup);
router.delete('/:id', protect, authorize('Manager', 'Admin'), deleteLookup);

module.exports = router;
