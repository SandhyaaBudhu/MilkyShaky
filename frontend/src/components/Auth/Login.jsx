import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      // Save user data to context
      login(res.data);

      // Role-based redirect
      const userEmail = res.data.email.toLowerCase();
      if (userEmail === "admin@example.com") {
        navigate("/config"); // admin goes to ConfigManager page
      } else if (userEmail === "manager@example.com") {
        navigate("/management-reports"); // manager goes to ManagementReports page
      } else {
        navigate("/order"); // patrons go to order page
      }


    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(135deg, #ffeef8 0%, #ffe0f0 50%, #ffd4e8 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Card */}
      <div
        style={{
          display: "flex",
          width: "1100px",
          height: "650px",
          borderRadius: "32px",
          overflow: "hidden",
          boxShadow: "0 25px 70px rgba(255,105,180,0.3)",
          background: "white",
        }}
      >
        {/* Left Decorative Panel */}
        <div
          style={{
            flex: 1,
            background: "linear-gradient(135deg, #ff69b4, #ff1493)",
            color: "white",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            padding: "60px",
          }}
        >
          <div style={{ fontSize: "120px", marginBottom: "30px" }}>🍦</div>
          <h2 style={{ fontSize: "36px", fontWeight: "bold", marginBottom: "20px" }}>Milky Shaky</h2>
          <p style={{ fontSize: "18px", lineHeight: 1.6 }}>
            Custom milkshakes made just for you! 🍓🍌🍫
          </p>
          <div style={{ marginTop: "40px", display: "flex", gap: "15px", fontSize: "40px" }}>
            <span>🍓</span>
            <span>🍫</span>
            <span>🍌</span>
            <span>☕</span>
          </div>
        </div>

        {/* Right Form Panel */}
        <div
          style={{
            width: "450px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "60px 40px",
          }}
        >
          <div style={{ width: "100%" }}>
            <h1
              style={{
                fontSize: "36px",
                fontWeight: "bold",
                background: "linear-gradient(135deg, #ff69b4, #ff1493)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                marginBottom: "10px",
              }}
            >
              Welcome Back! 💖
            </h1>
            <p style={{ color: "#999", fontSize: "16px", marginBottom: "30px" }}>
              Sign in to order your favorite milkshakes
            </p>

            {error && (
              <div
                style={{
                  background: "#fee",
                  color: "#c33",
                  padding: "14px",
                  borderRadius: "12px",
                  fontSize: "14px",
                  marginBottom: "25px",
                  textAlign: "center",
                }}
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "24px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "10px",
                    color: "#ff1493",
                    fontWeight: "600",
                    fontSize: "15px",
                  }}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="your@email.com"
                  style={{
                    width: "100%",
                    padding: "14px 18px",
                    border: "2px solid #ffc0e0",
                    borderRadius: "12px",
                    fontSize: "16px",
                    outline: "none",
                    transition: "all 0.3s",
                    boxSizing: "border-box",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#ff69b4")}
                  onBlur={(e) => (e.target.style.borderColor = "#ffc0e0")}
                />
              </div>

              <div style={{ marginBottom: "30px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "10px",
                    color: "#ff1493",
                    fontWeight: "600",
                    fontSize: "15px",
                  }}
                >
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  style={{
                    width: "100%",
                    padding: "14px 18px",
                    border: "2px solid #ffc0e0",
                    borderRadius: "12px",
                    fontSize: "16px",
                    outline: "none",
                    transition: "all 0.3s",
                    boxSizing: "border-box",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#ff69b4")}
                  onBlur={(e) => (e.target.style.borderColor = "#ffc0e0")}
                />
              </div>

              <button
                type="submit"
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
                  transition: "transform 0.2s",
                  boxShadow: "0 4px 20px rgba(255,105,180,0.4)",
                }}
                onMouseEnter={(e) => (e.target.style.transform = "translateY(-2px)")}
                onMouseLeave={(e) => (e.target.style.transform = "translateY(0)")}
              >
                Login 🍓
              </button>
            </form>

            <div
              style={{
                textAlign: "center",
                marginTop: "30px",
                fontSize: "15px",
                color: "#666",
              }}
            >
              Don't have an account?{" "}
              <span
                onClick={() => navigate("/signup")}
                style={{
                  color: "#ff1493",
                  fontWeight: "600",
                  cursor: "pointer",
                  textDecoration: "underline",
                }}
              >
                Create one
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
