const Stripe = require("stripe");
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

/**
 * Process payment using Stripe Payment Intents
 * @param {Object} options
 * @param {number} options.amount - Amount in ZAR
 * @param {string} options.orderId - MongoDB order ID
 * @param {string} options.userEmail - User email
 * @returns {Object} - success, transactionReference, clientSecret, error
 */
exports.processPayment = async ({ amount, orderId, userEmail }) => {
  try {
    const amountInCents = Math.round(amount * 100);
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInCents,
      currency: "zar",
      payment_method_types: ["card"],
      metadata: { orderId, userEmail }
    });

    return {
      success: true,
      transactionReference: paymentIntent.id,
      clientSecret: paymentIntent.client_secret,
      message: "PaymentIntent created. Use clientSecret on frontend to complete payment."
    };
  } catch (error) {
    console.error("Stripe payment error:", error);
    return { success: false, transactionReference: `STRIPE-ERROR-${Date.now()}`, error: error.message };
  }
};
