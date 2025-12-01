const Order = require("../models/Order");
const Lookup = require("../models/Lookup");
const SystemConfig = require("../models/SystemConfig");
const AuditLog = require("../models/AuditLog");
const PaymentTransaction = require("../models/PaymentTransaction");
const { sendOrderConfirmation } = require("../utils/emailService");
const { processPayment } = require("../utils/paymentGateway");
const { generateOrderNumber } = require("../utils/orderNumber");

// Dummy discount function
const calculateDiscount = async (userId) => 0;

// ------------------------------------------------------------
// CREATE ORDER
// ------------------------------------------------------------
exports.createOrder = async (req, res) => {
  try {
    const { restaurantId, pickupTime, items, paymentMethod, totalAmount } = req.body;

    if (!restaurantId || !pickupTime || !items?.length)
      return res.status(400).json({ message: "restaurantId, pickupTime and items are required" });

    if (!["Online", "InStore"].includes(paymentMethod))
      return res.status(400).json({ message: 'paymentMethod must be "Online" or "InStore"' });

    const subTotal = totalAmount;
    const discountPercentage = await calculateDiscount(req.user._id);
    const discountAmount = (subTotal * discountPercentage) / 100;
    const amountAfterDiscount = subTotal - discountAmount;

    const vatConfig = await SystemConfig.findOne({ configKey: "VATPercentage" });
    const vatPercentage = vatConfig ? parseFloat(vatConfig.configValue) : 0;
    const vatAmount = (amountAfterDiscount * vatPercentage) / 100;

    const finalTotal = parseFloat((amountAfterDiscount + vatAmount).toFixed(2));
    const orderNumber = await generateOrderNumber();

    const order = await Order.create({
      userId: req.user._id,
      restaurantId,
      pickupTime,
      orderNumber,
      subTotal,
      discountPercentage,
      vatPercentage,
      totalAmount: finalTotal,
      paymentMethod,
      paymentStatus: "Pending"
    });

    await AuditLog.create({
      tableName: "Order",
      recordId: order._id,
      actionType: "INSERT",
      actionBy: req.user._id,
      newValue: JSON.stringify({ orderNumber: order.orderNumber, totalAmount: order.totalAmount })
    });

    // In-store payment
    if (paymentMethod === "InStore") {
      try { await sendOrderConfirmation(req.user.email, order); } catch(e){ console.error("Email error:", e);}
      return res.status(201).json({
        success: true,
        message: "Order placed. Pay at the restaurant.",
        orderNumber: order.orderNumber
      });
    }

    // Online payment
    const paymentResult = await processPayment({
      amount: finalTotal,
      orderId: order._id.toString(),
      userEmail: req.user.email
    });

    await PaymentTransaction.create({
      orderId: order._id.toString(),
      transactionReference: paymentResult.transactionReference || `TXN-${Date.now()}`,
      amount: finalTotal,
      transactionStatus: paymentResult.success ? "Pending" : "Failed",
      paymentMethod: "Online"
    });

    return res.status(200).json({
      success: paymentResult.success,
      orderNumber: order.orderNumber,
      clientSecret: paymentResult.clientSecret || null,
      message: paymentResult.success ? "Order created. Complete payment using Stripe." : "Payment failed. Order saved but unpaid.",
      error: paymentResult.error || null
    });

  } catch (error) {
    console.error("createOrder error:", error);
    res.status(500).json({ message: "Server error creating order" });
  }
};

// ------------------------------------------------------------
// CONFIRM PAYMENT
// ------------------------------------------------------------
exports.confirmPayment = async (req, res) => {
  try {
    const { orderNumber } = req.params;
    const { paymentIntentId } = req.body;

    // Dev environment simulation
    const isDevSimulated = process.env.NODE_ENV === "development" && paymentIntentId === "dev-simulated";

    if (!paymentIntentId && !isDevSimulated)
      return res.status(400).json({ message: "paymentIntentId is required" });

    const order = await Order.findOne({ orderNumber });
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    // Prevent double-payment
    if (order.paymentStatus === "Paid") {
      return res.status(400).json({ message: "Payment already confirmed for this order" });
    }

    // Update order status
    order.paymentStatus = "Paid";
    await order.save();

    // Record transaction
    await PaymentTransaction.create({
      orderId: order._id.toString(),
      transactionReference: isDevSimulated ? `DEV-${Date.now()}` : paymentIntentId,
      amount: order.totalAmount,
      transactionStatus: "Success",
      paymentMethod: "Online"
    });

    // Send email confirmation
    try { await sendOrderConfirmation(req.user.email, order); } catch(e){ console.error("Email error:", e); }

    return res.status(200).json({
      success: true,
      message: "Payment confirmed",
      orderNumber: order.orderNumber
    });

  } catch (error) {
    console.error("confirmPayment error:", error);
    res.status(500).json({ message: "Server error confirming payment" });
  }
};

// ------------------------------------------------------------
// GET USER ORDERS
// ------------------------------------------------------------
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .populate("restaurantId")
      .sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    console.error("getMyOrders error:", error);
    res.status(500).json({ message: "Server error fetching orders" });
  }
};

// ------------------------------------------------------------
// GET ORDER BY ID
// ------------------------------------------------------------
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("restaurantId")
      .populate("userId");
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.status(200).json(order);
  } catch (error) {
    console.error("getOrderById error:", error);
    res.status(500).json({ message: "Server error fetching order" });
  }
};

// ------------------------------------------------------------
// GET ALL ORDERS (Admin / Manager)
// ------------------------------------------------------------
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId restaurantId")
      .sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    console.error("getAllOrders error:", error);
    res.status(500).json({ message: "Server error fetching all orders" });
  }
};
