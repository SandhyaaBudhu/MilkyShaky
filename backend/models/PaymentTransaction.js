const mongoose = require("mongoose");

const PaymentTransactionSchema = new mongoose.Schema({
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
  transactionReference: { type: String, required: true },
  amount: { type: Number, required: true },
  transactionStatus: { type: String, enum: ["Pending", "Success", "Failed"], default: "Pending" },
  paymentMethod: { type: String, enum: ["Online", "InStore"], required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("PaymentTransaction", PaymentTransactionSchema);
