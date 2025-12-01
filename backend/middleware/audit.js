const AuditLog = require('../models/AuditLog');

/**
 * Creates a middleware to log actions on a specific table.
 * @param {string} tableName - Name of the table/collection being affected
 * @param {string} actionType - Type of action (CREATE, UPDATE, DELETE, etc.)
 * @returns {function} Express middleware function
 */
exports.logAudit = (tableName, actionType) => {
  return async (req, res, next) => {
    // Keep reference to original res.json method
    const originalJson = res.json;

    // Override res.json to capture successful responses
    res.json = function (data) {
      // Only log if response status is 2xx
      if (res.statusCode >= 200 && res.statusCode < 300) {
        const auditLog = new AuditLog({
          tableName,
          recordId: data._id || data.id || req.params.id,  // record being affected
          actionType,
          actionBy: req.user ? req.user._id : null,        // user performing action
          oldValue: req.body.oldValue ? JSON.stringify(req.body.oldValue) : null, // previous state
          newValue: JSON.stringify(req.body)              // new state
        });

        // Save audit log asynchronously
        auditLog.save().catch(err => console.error('❌ Audit log error:', err));
      }

      // Call the original res.json to continue normal response flow
      originalJson.call(this, data);
    };

    next();
  };
};
