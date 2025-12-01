require('dotenv').config();
const { sendOrderConfirmation } = require('./utils/emailService');

// Minimal test order
const testOrder = {
  orderNumber: 'TEST-12345',
  pickupTime: new Date(),
  totalAmount: 99.99,
  subTotal: 99.99,
  discountPercentage: 0,
  vatPercentage: 15,
  paymentReference: 'TESTPAY123'
};

const recipientEmail = 'sandhyaabudhu@gmail.com';

(async () => {
  try {
    console.log('📧 Sending test order confirmation email...');
    await sendOrderConfirmation(recipientEmail, testOrder);
    console.log('✅ Test email sent. Check inbox and spam folder!');
  } catch (err) {
    console.error('❌ Failed to send test email:', err);
  }
})();
