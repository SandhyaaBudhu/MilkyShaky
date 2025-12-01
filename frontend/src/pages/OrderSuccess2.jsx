import { useLocation, Link } from "react-router-dom";

export default function OrderSuccess2() {
  const location = useLocation();
  const { orderNumber } = location.state || {};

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
        <div style={{ fontSize: "100px", marginBottom: "30px" }}>✅</div>
        <h1 style={{
          fontSize: "48px",
          fontWeight: "bold",
          background: "linear-gradient(135deg, #ff69b4, #ff1493)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: "20px"
        }}>
          Payment Successful! 🎉
        </h1>
        <p style={{ fontSize: "18px", color: "#666", lineHeight: "1.6", marginBottom: "30px" }}>
          🎊 Your payment has been processed successfully! A receipt has been sent to your email.
        </p>

        <div style={{
          background: "linear-gradient(135deg, #fff5fb, #ffe0f0)",
          padding: "25px",
          borderRadius: "16px",
          marginBottom: "35px",
          border: "2px solid #ffc0e0"
        }}>
          <p style={{ fontSize: "16px", color: "#ff1493", fontWeight: "600", marginBottom: "8px" }}>
            Your Order Number
          </p>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#ff1493", letterSpacing: "2px", margin: 0 }}>
            #{orderNumber || "XXXXX"}
          </p>
        </div>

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
            boxShadow: "0 4px 20px rgba(255, 105, 180, 0.4)"
          }}
        >
          Back to Home 🏠
        </Link>
      </div>
    </div>
  );
}
