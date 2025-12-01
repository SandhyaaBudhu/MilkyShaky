const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,           // smtp.maileroo.com
  port: parseInt(process.env.EMAIL_PORT || '587', 10), // 465, 587 or 2525
  secure: process.env.EMAIL_PORT === '465', // true for 465, false for others
  auth: {
    user: process.env.EMAIL_USER,         // Maileroo login email
    pass: process.env.EMAIL_PASS          // Maileroo SMTP key 
  }
});

// Helper to format currency (ZAR)
const formatAmount = (amt) => {
  if (typeof amt !== 'number') return amt;
  return `R${amt.toFixed(2)}`;
};

// Send order confirmation email (InStore / order placed)
exports.sendOrderConfirmation = async (email, order) => {
  try {
    const mailOptions = {
      from: `"Milky Shaky" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Order Confirmation - Milky Shaky Custom Drinks',
      html: `
        <h2>Order Confirmation</h2>
        <p>Thank you for your order!</p>
        <p><strong>Order Number:</strong> ${order.orderNumber}</p>
        <p><strong>Pickup Time:</strong> ${new Date(order.pickupTime).toLocaleString()}</p>
        <p><strong>Total Amount:</strong> ${formatAmount(order.totalAmount)}</p>
        <p>Please pay at the restaurant when you pick up your order.</p>
        <hr />
        <p>Milky Shaky Custom Drinks</p>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('✅ Order confirmation email sent to:', email);
  } catch (error) {
    console.error('❌ Error sending order confirmation email:', error);
  }
};

// Send receipt email (successful Online payment)
exports.sendReceipt = async (email, order) => {
  try {
    const discountAmount = (order.subTotal * (order.discountPercentage || 0)) / 100;
    const vatAmount = (order.totalAmount * (order.vatPercentage || 0)) / (100 + (order.vatPercentage || 0));

    const mailOptions = {
      from: `"Milky Shaky" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Payment Receipt - Milky Shaky Custom Drinks',
      html: `
        <h2>Payment Receipt</h2>
        <p>Your payment has been successfully processed.</p>
        <p><strong>Order Number:</strong> ${order.orderNumber}</p>
        <p><strong>Payment Reference:</strong> ${order.paymentReference || 'N/A'}</p>
        <p><strong>Subtotal:</strong> ${formatAmount(order.subTotal)}</p>
        <p><strong>Discount (${order.discountPercentage || 0}%):</strong> -${formatAmount(discountAmount)}</p>
        <p><strong>VAT (${order.vatPercentage || 0}%):</strong> ${formatAmount(vatAmount)}</p>
        <p><strong>Total Amount Paid:</strong> ${formatAmount(order.totalAmount)}</p>
        <p>Thank you for your business!</p>
        <hr />
        <p>Milky Shaky Custom Drinks</p>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('✅ Receipt email sent to:', email);
  } catch (error) {
    console.error('❌ Error sending receipt email:', error);
  }
};
