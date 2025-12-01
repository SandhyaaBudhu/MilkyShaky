import { useState, useEffect } from "react";
import axios from "axios";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";

// ----------------------------
// Stripe Setup
// ----------------------------
const stripePromise = loadStripe("pk_test_51SYy7ZKG8AQDAZ68k3Eu2Kwe0UafyFdrf4lVqbNbM9JO9fKthEx1cTu33ohUTmYw0DWU6XrdRhBd54Mgv6k67m0y004WMd9fQQ");

// ----------------------------
// Stripe Payment Form Component
// ----------------------------
function StripePaymentForm({ clientSecret, orderNumber, user, onPaymentSuccess }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePayment = async () => {
    setLoading(true);
    setError("");

    try {
      if (process.env.NODE_ENV === "development") {
        // DEV bypass
        await axios.post(
          `http://localhost:5000/api/orders/${orderNumber}/confirm-payment`,
          { paymentIntentId: "dev-simulated" },
          { headers: { Authorization: `Bearer ${user.token}` } }
        );
        onPaymentSuccess(orderNumber);
        return;
      }

      if (!stripe || !elements) return;

      const card = elements.getElement(CardElement);
      const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: { card, billing_details: { email: user.email } },
      });

      if (stripeError) {
        setError(stripeError.message);
        return;
      }

      if (!paymentIntent?.id) {
        setError("Payment failed: missing paymentIntent ID.");
        return;
      }

      await axios.post(
        `http://localhost:5000/api/orders/${orderNumber}/confirm-payment`,
        { paymentIntentId: paymentIntent.id },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );

      onPaymentSuccess(orderNumber);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div style={{ padding: "16px", background: "#fff", borderRadius: "12px", marginBottom: "20px" }}>
        <CardElement options={{ style: { base: { fontSize: "16px", color: "#000" } } }} />
      </div>

      {error && (
        <div
          style={{
            background: "#fee",
            color: "#c33",
            padding: "12px",
            borderRadius: "10px",
            fontSize: "14px",
            marginBottom: "15px",
            textAlign: "center",
          }}
        >
          {error}
        </div>
      )}

      <button
        type="button"
        onClick={handlePayment}
        disabled={loading}
        style={{
          width: "100%",
          padding: "16px",
          background: loading ? "#ccc" : "linear-gradient(135deg, #ff69b4, #ff1493)",
          color: "white",
          border: "none",
          borderRadius: "12px",
          fontSize: "18px",
          fontWeight: "600",
          cursor: loading ? "not-allowed" : "pointer",
          boxShadow: "0 4px 20px rgba(255,105,180,0.4)",
        }}
      >
        {loading ? "Processing..." : "Pay Now 💳"}
      </button>
    </div>
  );
}

// ----------------------------
// Main Order Form Component
// ----------------------------
export default function OrderForm({ restaurants, user }) {
  const navigate = useNavigate();

  const [restaurantId, setRestaurantId] = useState("");
  const [pickupTimeOnly, setPickupTimeOnly] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Online");
  const [orderItems, setOrderItems] = useState([{ quantity: 1, flavourId: "", consistencyId: "", toppingId: "" }]);
  const [flavours, setFlavours] = useState([]);
  const [consistencies, setConsistencies] = useState([]);
  const [toppings, setToppings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [clientSecret, setClientSecret] = useState("");
  const [orderNumber, setOrderNumber] = useState("");

  // Fetch menu items
  useEffect(() => {
    const fetchConfigs = async () => {
      try {
        const [f, c, t] = await Promise.all([
          axios.get("http://localhost:5000/api/config?type=Flavour"),
          axios.get("http://localhost:5000/api/config?type=Consistency"),
          axios.get("http://localhost:5000/api/config?type=Topping"),
        ]);
        setFlavours(f.data || []);
        setConsistencies(c.data || []);
        setToppings(t.data || []);
      } catch (err) {
        console.error(err);
        setError("Unable to load menu items. Please contact admin.");
      }
    };
    fetchConfigs();
  }, []);

  // Order item handlers
  const addOrderItem = () => setOrderItems([...orderItems, { quantity: 1, flavourId: "", consistencyId: "", toppingId: "" }]);
  const removeOrderItem = (index) => orderItems.length > 1 && setOrderItems(orderItems.filter((_, i) => i !== index));
  const updateOrderItem = (index, field, value) => {
    const updated = [...orderItems];
    updated[index][field] = value;
    setOrderItems(updated);
  };

  // Price calculation
  const calculateItemPrice = (item) => {
    const flavour = flavours.find(f => f._id === item.flavourId);
    const consistency = consistencies.find(c => c._id === item.consistencyId);
    const topping = toppings.find(t => t._id === item.toppingId);
    if (!flavour || !consistency || !topping) return 0;
    return (parseFloat(flavour.configValue) + parseFloat(consistency.configValue) + parseFloat(topping.configValue)) * item.quantity;
  };

  const { subTotal, vat, total } = orderItems.reduce(
    (acc, item) => {
      const price = calculateItemPrice(item);
      acc.subTotal += price;
      acc.vat += price * 0.15;
      acc.total += price * 1.15;
      return acc;
    },
    { subTotal: 0, vat: 0, total: 0 }
  );

  // Handle order submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!user?.token) return setError("You must be logged in to place an order.");
    if (!restaurantId) return setError("Please select a pickup location!");
    if (!pickupTimeOnly) return setError("Please select pickup time!");
    for (let i = 0; i < orderItems.length; i++) {
      const item = orderItems[i];
      if (!item.flavourId || !item.consistencyId || !item.toppingId)
        return setError(`Please complete all fields for shake #${i + 1}`);
    }

    setLoading(true);

    try {
      const now = new Date();
      const [hours, minutes] = pickupTimeOnly.split(":").map(Number);
      const pickupTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes).toISOString();

      const totalAmount = parseFloat(total.toFixed(2));

      const orderData = {
        restaurantId,
        pickupTime,
        items: orderItems.map(item => ({
          quantity: item.quantity,
          flavour: flavours.find(f => f._id === item.flavourId)?.configKey || "",
          consistency: consistencies.find(c => c._id === item.consistencyId)?.configKey || "",
          topping: toppings.find(t => t._id === item.toppingId)?.configKey || "",
        })),
        paymentMethod,
        totalAmount,
      };

      const response = await axios.post("http://localhost:5000/api/orders", orderData, {
        headers: { Authorization: `Bearer ${user.token}` },
      });

      const data = response.data;
      setOrderNumber(data.orderNumber);

      if (paymentMethod === "Online") {
        if (!data.clientSecret) throw new Error("Stripe clientSecret missing.");
        setClientSecret(data.clientSecret);
      } else {
        navigate("/order-success", { state: { orderNumber: data.orderNumber, message: "Your order has been placed successfully." } });
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || err.message || "Failed to place order.");
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = (orderNumber) => {
    navigate("/order-success-online", { state: { orderNumber, paymentStatus: "Paid" } });
    setClientSecret("");
  };


  // ----------------------------
  // Render
  // ----------------------------
  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: "flex", gap: "30px" }}>
        {/* Left Column: Drinks */}
        <div style={{ flex: 2 }}>
          <div style={{ background: "white", padding: "30px", borderRadius: "24px", boxShadow: "0 10px 40px rgba(255,105,180,0.2)" }}>
            <h2 style={{ fontSize: "28px", fontWeight: "bold", color: "#ff1493", marginBottom: "25px" }}>🥤 Your Drinks</h2>
            {orderItems.map((item, index) => (
              <div
                key={index}
                style={{ background: "linear-gradient(135deg, #fff5fb, #ffe0f0)", padding: "25px", borderRadius: "16px", marginBottom: "20px", border: "2px solid #ffc0e0" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                  <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#ff1493" }}>Shake #{index + 1}</h3>
                  {orderItems.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeOrderItem(index)}
                      style={{
                        background: "#ff1493",
                        color: "white",
                        border: "none",
                        padding: "8px 16px",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontSize: "14px",
                        fontWeight: "600",
                      }}
                    >
                      Remove ❌
                    </button>
                  )}
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                  <div>
                    <label style={{ display: "block", marginBottom: "8px", color: "#ff1493", fontWeight: "600" }}>Quantity</label>
                    <select
                      value={item.quantity}
                      onChange={(e) => updateOrderItem(index, "quantity", parseInt(e.target.value))}
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "2px solid #ffc0e0",
                        borderRadius: "10px",
                        fontSize: "16px",
                        backgroundColor: "white",
                        color: "#000",
                      }}
                    >
                      {[...Array(10).keys()].map((n) => (
                        <option key={n + 1} value={n + 1}>
                          {n + 1}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ display: "block", marginBottom: "8px", color: "#ff1493", fontWeight: "600" }}>Flavour</label>
                    <select
                      value={item.flavourId}
                      onChange={(e) => updateOrderItem(index, "flavourId", e.target.value)}
                      required
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "2px solid #ffc0e0",
                        borderRadius: "10px",
                        fontSize: "16px",
                        backgroundColor: "white",
                        color: "#000",
                      }}
                    >
                      <option value="">Select Flavour...</option>
                      {flavours.map((f) => (
                        <option key={f._id} value={f._id}>
                          {f.configKey} - R{parseFloat(f.configValue).toFixed(2)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ display: "block", marginBottom: "8px", color: "#ff1493", fontWeight: "600" }}>Consistency</label>
                    <select
                      value={item.consistencyId}
                      onChange={(e) => updateOrderItem(index, "consistencyId", e.target.value)}
                      required
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "2px solid #ffc0e0",
                        borderRadius: "10px",
                        fontSize: "16px",
                        backgroundColor: "white",
                        color: "#000",
                      }}
                    >
                      <option value="">Select Consistency...</option>
                      {consistencies.map((c) => (
                        <option key={c._id} value={c._id}>
                          {c.configKey} - R{parseFloat(c.configValue).toFixed(2)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ display: "block", marginBottom: "8px", color: "#ff1493", fontWeight: "600" }}>Topping</label>
                    <select
                      value={item.toppingId}
                      onChange={(e) => updateOrderItem(index, "toppingId", e.target.value)}
                      required
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "2px solid #ffc0e0",
                        borderRadius: "10px",
                        fontSize: "16px",
                        backgroundColor: "white",
                        color: "#000",
                      }}
                    >
                      <option value="">Select Topping...</option>
                      {toppings.map((t) => (
                        <option key={t._id} value={t._id}>
                          {t.configKey} - R{parseFloat(t.configValue).toFixed(2)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div
                  style={{
                    marginTop: "15px",
                    padding: "12px",
                    background: "white",
                    borderRadius: "10px",
                    textAlign: "right",
                    fontWeight: "600",
                    color: "#ff1493",
                  }}
                >
                  Price: R{calculateItemPrice(item).toFixed(2)}
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addOrderItem}
              style={{
                width: "100%",
                padding: "16px",
                background: "linear-gradient(135deg, #ff69b4, #ff1493)",
                color: "white",
                border: "none",
                borderRadius: "12px",
                fontSize: "17px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              + Add Another Shake
            </button>
          </div>
        </div>

        {/* Right Column: Order Details */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "24px",
              boxShadow: "0 10px 40px rgba(255,105,180,0.2)",
              position: "sticky",
              top: "20px",
            }}
          >
            <h2 style={{ fontSize: "24px", fontWeight: "bold", color: "#ff1493", marginBottom: "25px" }}>📋 Order Details</h2>

            {/* Pickup Location */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", color: "#ff1493", fontWeight: "600" }}>Pickup Location 📍</label>
              <select
                value={restaurantId}
                onChange={(e) => setRestaurantId(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "2px solid #ffc0e0",
                  borderRadius: "10px",
                  fontSize: "16px",
                  backgroundColor: "white",
                  color: "#000",
                }}
              >
                <option value="">Select Restaurant...</option>
                {restaurants.map((r) => (
                  <option key={r._id} value={r._id}>
                    {r.restaurantName}
                  </option>
                ))}
              </select>
            </div>

            {/* Pickup Time */}
            <div style={{ marginBottom: "25px" }}>
              <label style={{ display: "block", marginBottom: "8px", color: "#ff1493", fontWeight: "600" }}>Pickup Time ⏰</label>
              <input
                type="time"
                value={pickupTimeOnly}
                onChange={(e) => setPickupTimeOnly(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "2px solid #ffc0e0",
                  borderRadius: "10px",
                  fontSize: "16px",
                  backgroundColor: "white",
                  color: "#000",
                }}
              />
            </div>

            {/* Payment Method */}
            <div style={{ marginBottom: "25px" }}>
              <label style={{ display: "block", marginBottom: "12px", color: "#ff1493", fontWeight: "600" }}>Payment Method 💳</label>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("Online")}
                  style={{
                    flex: 1,
                    padding: "12px",
                    background: paymentMethod === "Online" ? "linear-gradient(135deg, #ff69b4, #ff1493)" : "white",
                    color: paymentMethod === "Online" ? "white" : "#ff1493",
                    border: "2px solid #ff1493",
                    borderRadius: "10px",
                    fontSize: "15px",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  💳 Pay Online
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("InStore")}
                  style={{
                    flex: 1,
                    padding: "12px",
                    background: paymentMethod === "InStore" ? "linear-gradient(135deg, #ff69b4, #ff1493)" : "white",
                    color: paymentMethod === "InStore" ? "white" : "#ff1493",
                    border: "2px solid #ff1493",
                    borderRadius: "10px",
                    fontSize: "15px",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  🏪 Pay at Store
                </button>
              </div>
            </div>

            {/* Price Summary */}
            <div style={{ background: "linear-gradient(135deg, #fff5fb, #ffe0f0)", padding: "20px", borderRadius: "12px", marginBottom: "20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", fontSize: "16px", color: "#000" }}>
                <span>Subtotal:</span>
                <span style={{ fontWeight: "600" }}>R{subTotal.toFixed(2)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", fontSize: "16px", color: "#000" }}>
                <span>VAT (15%):</span>
                <span style={{ fontWeight: "600" }}>R{vat.toFixed(2)}</span>
              </div>
              <div
                style={{
                  borderTop: "2px solid #ffc0e0",
                  paddingTop: "10px",
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "20px",
                  fontWeight: "bold",
                  color: "#ff1493",
                }}
              >
                <span>Total:</span>
                <span>R{total.toFixed(2)}</span>
              </div>
            </div>

            {error && (
              <div style={{ background: "#fee", color: "#c33", padding: "12px", borderRadius: "10px", fontSize: "14px", marginBottom: "15px", textAlign: "center" }}>
                {error}
              </div>
            )}

            {/* Stripe Payment */}
            {clientSecret ? (
              <div>
                <h2 style={{ color: "#ff1493", marginBottom: "20px" }}>💳 Complete Your Payment</h2>
                {user?.token ? (
                  <Elements stripe={stripePromise}>
                    <StripePaymentForm clientSecret={clientSecret} orderNumber={orderNumber} user={user} onPaymentSuccess={handlePaymentSuccess} />
                  </Elements>
                ) : (
                  <div style={{ color: "#c33" }}>You must be logged in to pay online.</div>
                )}
              </div>
            ) : (
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: "100%",
                  padding: "16px",
                  background: loading ? "#ccc" : "linear-gradient(135deg, #ff69b4, #ff1493)",
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  fontSize: "18px",
                  fontWeight: "600",
                  cursor: loading ? "not-allowed" : "pointer",
                  boxShadow: "0 4px 20px rgba(255,105,180,0.4)",
                }}
              >
                {loading ? "Processing..." : paymentMethod === "Online" ? "Place Order & Pay 💳" : "Place Order 🍦"}
              </button>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
