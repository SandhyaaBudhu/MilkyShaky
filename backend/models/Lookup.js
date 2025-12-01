const mongoose = require('mongoose');

const LookupSchema = new mongoose.Schema({
  lookupType: {
    type: String,
    required: true,
    enum: ['Flavour', 'Topping', 'Consistency']
  },
  lookupValue: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model('Lookup', LookupSchema);
