const Lookup = require('../models/Lookup');
const AuditLog = require('../models/AuditLog');

// @desc    Get all lookups (optionally filtered by type)
exports.getLookups = async (req, res) => {
  try {
    const { type } = req.query;
    const filter = type ? { lookupType: type, isActive: true } : { isActive: true };
    const lookups = await Lookup.find(filter);
    res.json(lookups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create lookup
exports.createLookup = async (req, res) => {
  try {
    const lookup = await Lookup.create(req.body);

    // Audit log
    await AuditLog.create({
      tableName: 'Lookup',
      recordId: lookup._id,
      actionType: 'INSERT',
      actionBy: req.user._id,
      newValue: JSON.stringify(req.body)
    });

    res.status(201).json(lookup);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update lookup
exports.updateLookup = async (req, res) => {
  try {
    const oldLookup = await Lookup.findById(req.params.id);
    const lookup = await Lookup.findByIdAndUpdate(req.params.id, req.body, { new: true });

    // Audit log
    await AuditLog.create({
      tableName: 'Lookup',
      recordId: lookup._id,
      actionType: 'UPDATE',
      actionBy: req.user._id,
      oldValue: JSON.stringify(oldLookup),
      newValue: JSON.stringify(req.body)
    });

    res.json(lookup);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete lookup
exports.deleteLookup = async (req, res) => {
  try {
    const lookup = await Lookup.findById(req.params.id);
    await Lookup.findByIdAndUpdate(req.params.id, { isActive: false });

    // Audit log
    await AuditLog.create({
      tableName: 'Lookup',
      recordId: req.params.id,
      actionType: 'DELETE',
      actionBy: req.user._id,
      oldValue: JSON.stringify(lookup)
    });

    res.json({ message: 'Lookup deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
