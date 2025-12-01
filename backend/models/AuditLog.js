const mongoose = require('mongoose');

const AuditLogSchema = new mongoose.Schema({
  tableName: {
    type: String,
    required: true
  },
  recordId: {
    type: String
  },
  fieldName: {
    type: String
  },
  oldValue: {
    type: String
  },
  newValue: {
    type: String
  },
  actionType: {
    type: String,
    required: true,
    enum: ['INSERT', 'UPDATE', 'DELETE']
  },
  actionDate: {
    type: Date,
    default: Date.now
  },
  actionBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
});

module.exports = mongoose.model('AuditLog', AuditLogSchema);
