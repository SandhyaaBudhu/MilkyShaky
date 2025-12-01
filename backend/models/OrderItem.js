const mongoose = require('mongoose');

const OrderItemSchema = new mongoose.Schema({
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  flavourId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lookup',
    required: true
  },
  consistencyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lookup',
    required: true
  },
  toppingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lookup',
    required: true
  },
  unitPrice: {
    type: Number,
    required: true
  },
  totalPrice: {
    type: Number,
    required: true
  }
});

module.exports = mongoose.model('OrderItem', OrderItemSchema);