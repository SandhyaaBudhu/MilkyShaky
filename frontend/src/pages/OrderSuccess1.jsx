import { useLocation, Link } from "react-router-dom";

export default function OrderSuccess1() {
  const location = useLocation();
  const { orderNumber, message } = location.state || {};

  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #ffeef8 0%, #ffe0f0 50%, #ffd4e8 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "40px 20px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "60px 80px",
          borderRadius: "32px",
          boxShadow: "0 25px 70px rgba(255, 105, 180, 0.3)",
          textAlign: "center",
          maxWidth: "700px",
          width: "100%",
        }}
      >
        {/* Animated Success Icon */}
        <div
          style={{
            fontSize: "100px",
            marginBottom: "30px",
            animation: "bounce 1s ease",
          }}
        >
          ✅
        </div>

        <style>
          {`
            @keyframes bounce {
              0%, 100% { transform: scale(1); }
              50% { transform: scale(1.2); }
            }
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}
        </style>

        {/* Success Title */}
        <h1
          style={{
            fontSize: "48px",
            fontWeight: "bold",
            background: "linear-gradient(135deg, #ff69b4, #ff1493)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "20px",
            animation: "fadeIn 0.8s ease",
          }}
        >
          Order Successful! 🎉
        </h1>

        {/* Success Message */}
        <p
          style={{
            fontSize: "18px",
            color: "#666",
            lineHeight: "1.6",
            marginBottom: "30px",
            animation: "fadeIn 1s ease",
          }}
        >
          {message || "🍦 Your order has been placed! You can now go to the store to pick it up."}
        </p>

        {/* Order Number Box */}
        <div
          style={{
            background: "linear-gradient(135deg, #fff5fb, #ffe0f0)",
            padding: "25px",
            borderRadius: "16px",
            marginBottom: "35px",
            border: "2px solid #ffc0e0",
            animation: "fadeIn 1.2s ease",
          }}
        >
          <p
            style={{
              fontSize: "16px",
              color: "#ff1493",
              fontWeight: "600",
              marginBottom: "8px",
            }}
          >
            Your Order Number
          </p>
          <p
            style={{
              fontSize: "32px",
              fontWeight: "bold",
              color: "#ff1493",
              letterSpacing: "2px",
              margin: 0,
            }}
          >
            #{orderNumber || "XXXXX"}
          </p>
        </div>

        {/* Additional Info */}
        <div
          style={{
            background: "#f9f9f9",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "35px",
            animation: "fadeIn 1.4s ease",
          }}
        >
          <p
            style={{
              fontSize: "15px",
              color: "#666",
              margin: 0,
              lineHeight: "1.8",
            }}
          >
            🏪 Please present this order number at the store to collect your milkshake. Enjoy!
          </p>
        </div>

        {/* Action Button */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            animation: "fadeIn 1.6s ease",
          }}
        >
          <Link
            to="/"
            style={{
              padding: "18px 50px",
              background: "linear-gradient(135deg, #ff69b4, #ff1493)",
              color: "white",
              borderRadius: "12px",
              textDecoration: "none",
              fontSize: "18px",
              fontWeight: "600",
              boxShadow: "0 4px 20px rgba(255, 105, 180, 0.4)",
              transition: "transform 0.2s",
              display: "inline-block",
            }}
            onMouseEnter={(e) => (e.target.style.transform = "translateY(-2px)")}
            onMouseLeave={(e) => (e.target.style.transform = "translateY(0)")}
          >
            Back to Home 🏠
          </Link>
        </div>

        {/* Decorative Elements */}
        <div
          style={{
            marginTop: "40px",
            fontSize: "40px",
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            animation: "fadeIn 1.8s ease",
          }}
        >
          <span>🍓</span>
          <span>🍫</span>
          <span>🍌</span>
          <span>☕</span>
        </div>
      </div>
    </div>
  );
}
