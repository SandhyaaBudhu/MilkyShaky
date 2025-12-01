import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import OrderForm from "../components/Order/OrderForm";

export default function Order() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [lookups, setLookups] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.token) return;

    const fetchData = async () => {
      try {
        // Fetch system configs
        const res = await fetch("http://localhost:5000/api/config", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        const data = await res.json();

        // Map configs to lookup format for DrinkContainer
        const transformedLookups = data
          .filter(c => ["Flavour", "Topping", "Consistency"].includes(c.type))
          .map(c => ({
            _id: c._id,
            lookupType: c.type,
            lookupValue: c.configValue
          }));

        setLookups(transformedLookups);

        // Fetch restaurants normally
        const restRes = await fetch("http://localhost:5000/api/restaurants");
        const restData = await restRes.json();
        setRestaurants(restData);

        setLoading(false);
      } catch (err) {
        console.error(err);
        setLookups([]); // No hardcoded fallback
        setRestaurants([]);
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  const handleOrderPlaced = (orderNumber) => {
    alert(`Order placed successfully! Order #${orderNumber}`);
    navigate("/my-orders");
  };

  if (!user) {
    return (
      <div style={{ width: "100vw", height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "linear-gradient(135deg, #ffeef8 0%, #ffe0f0 50%, #ffd4e8 100%)" }}>
        <div style={{ background: "white", padding: "40px 60px", borderRadius: "24px", boxShadow: "0 20px 60px rgba(255, 105, 180, 0.3)", textAlign: "center" }}>
          <div style={{ fontSize: "80px", marginBottom: "20px" }}>🔒</div>
          <h2 style={{ fontSize: "28px", fontWeight: "bold", color: "#ff1493", marginBottom: "10px" }}>Please Login</h2>
          <p style={{ color: "#666", fontSize: "16px" }}>You need to login to place an order.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: "100vw", minHeight: "100vh", background: "linear-gradient(135deg, #ffeef8 0%, #ffe0f0 50%, #ffd4e8 100%)", fontFamily: "system-ui, -apple-system, sans-serif", padding: "40px 20px", boxSizing: "border-box" }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto 30px auto", textAlign: "center" }}>
        <div style={{ background: "white", padding: "30px 40px", borderRadius: "24px", boxShadow: "0 10px 40px rgba(255, 105, 180, 0.2)", display: "flex", flexDirection: "column", alignItems: "center", gap: "15px" }}>
          <span style={{ fontSize: "42px" }}>🍦</span>
          <h1 style={{ fontSize: "42px", fontWeight: "bold", background: "linear-gradient(135deg, #ff69b4, #ff1493)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", margin: 0 }}>
            Create Your Milkshake
          </h1>
          <p style={{ color: "#999", fontSize: "18px", margin: 0 }}>Hi {user.firstName}! Customize your perfect milkshake below 🍓</p>
        </div>
      </div>

      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        {loading ? (
          <div style={{ background: "white", padding: "60px", borderRadius: "24px", textAlign: "center", boxShadow: "0 10px 40px rgba(255, 105, 180, 0.2)" }}>
            <div style={{ fontSize: "60px", marginBottom: "20px" }}>🍦</div>
            <p style={{ fontSize: "20px", color: "#ff1493", fontWeight: "600" }}>Loading delicious options...</p>
          </div>
        ) : (
          <OrderForm lookups={lookups} restaurants={restaurants} user={user} onOrderPlaced={handleOrderPlaced} />
        )}
      </div>
    </div>
  );
}
