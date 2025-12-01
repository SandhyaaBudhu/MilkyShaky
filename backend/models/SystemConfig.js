const mongoose = require('mongoose');

const SystemConfigSchema = new mongoose.Schema({
  configKey: { type: String, required: true, unique: true },
  configValue: { type: mongoose.Schema.Types.Mixed, required: true },

  // ⭐ NEW — you MUST add this so configs can store Flavour/Topping/etc.
  type: { 
    type: String,
    enum: ["Flavour", "Topping", "Consistency", "VAT", "MaxDrinks", "MinDrinks", "Other"],
    required: true
  },

  lastModifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  lastModifiedDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SystemConfig', SystemConfigSchema);
