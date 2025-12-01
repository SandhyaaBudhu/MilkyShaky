// utils/orderNumber.js
const Order = require('../models/Order');

const randomPart = () => Math.random().toString(36).substring(2, 8).toUpperCase();

exports.generateOrderNumber = async () => {
  // Format: ORD-YYYYMMDD-XXXXXX
  const datePart = new Date().toISOString().slice(0,10).replace(/-/g,'');
  let orderNumber;
  let exists = true;
  let attempts = 0;

  // Try a few times to avoid collisions
  while (exists && attempts < 5) {
    orderNumber = `ORD-${datePart}-${randomPart()}`;
    // Check uniqueness
    // Note: this is lightweight; on heavy scale consider a counter or separate sequence collection
    // but for typical usage this is sufficient.
    // eslint-disable-next-line no-await-in-loop
    const found = await Order.findOne({ orderNumber }).lean().exec();
    exists = !!found;
    attempts++;
  }

  // If still exists (very unlikely), append timestamp
  if (exists) {
    orderNumber = `ORD-${datePart}-${Date.now().toString().slice(-6)}`;
  }

  return orderNumber;
};
