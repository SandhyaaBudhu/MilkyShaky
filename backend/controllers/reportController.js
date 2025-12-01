const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');

// @desc Get patron order history
// @route GET /api/reports/patron-history
exports.getPatronHistory = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id, paymentStatus: 'Paid' })
      .populate('restaurantId')
      .sort({ orderDate: -1 });

    const ordersWithItems = await Promise.all(
      orders.map(async (order) => {
        const items = await OrderItem.find({ orderId: order._id })
          .populate('flavourId consistencyId toppingId');
        return { ...order.toObject(), items };
      })
    );

    res.json(ordersWithItems);
  } catch (error) {
    console.error("Error fetching patron history:", error);
    res.status(500).json({ message: "Failed to fetch patron history" });
  }
};

// @desc Get all orders with optional filters (Admin + Manager)
// @route GET /api/reports/all-orders
exports.getAllOrders = async (req, res) => {
  try {
    const { startDate, endDate, restaurantId, paymentStatus } = req.query;

    // Build dynamic filter
    let filter = {};
    if (startDate && endDate) {
      filter.orderDate = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }
    if (restaurantId) filter.restaurantId = restaurantId;
    if (paymentStatus) filter.paymentStatus = paymentStatus;

    const orders = await Order.find(filter)
      .populate('userId', 'email firstName lastName')
      .populate('restaurantId')
      .sort({ orderDate: -1 });

    const ordersWithItems = await Promise.all(
      orders.map(async (order) => {
        const items = await OrderItem.find({ orderId: order._id })
          .populate('flavourId consistencyId toppingId');
        return { ...order.toObject(), items };
      })
    );

    res.json(ordersWithItems);
  } catch (error) {
    console.error("Error fetching filtered orders:", error);
    res.status(500).json({ message: "Failed to fetch filtered orders" });
  }
};
