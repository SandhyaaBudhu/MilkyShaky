import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    email: "",
    password: "",
    mobileNumber: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      console.log("Submitting signup form:", form);

      // Correct endpoint to match backend
      const response = await axios.post("http://localhost:5000/api/auth/signup", form);

      console.log("Signup successful:", response.data);

      // Optionally store token
      localStorage.setItem("token", response.data.token);

      // Navigate to login or dashboard
      navigate("/");
    } catch (err) {
      console.error("Signup error:", err);

      if (err.response) {
        // Backend returned an error
        console.error("Backend response data:", err.response.data);
        setError(err.response.data.message || "Signup failed");
      } else if (err.request) {
        // Request made but no response
        console.error("No response received:", err.request);
        setError("No response from server. Please check your backend.");
      } else {
        // Other errors
        setError(err.message);
      }
    }
  };

  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #ffeef8 0%, #ffe0f0 50%, #ffd4e8 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "white",
          borderRadius: "32px",
          boxShadow: "0 25px 70px rgba(255,105,180,0.3)",
          padding: "30px 25px",
          boxSizing: "border-box",
        }}
      >
        <h1
          style={{
            fontSize: "34px",
            fontWeight: "bold",
            background: "linear-gradient(135deg, #ff69b4, #ff1493)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "25px",
            textAlign: "center",
          }}
        >
          Create Account 💕
        </h1>

        {error && (
          <div
            style={{
              background: "#ffe6e6",
              color: "#c33",
              padding: "12px",
              borderRadius: "12px",
              fontSize: "14px",
              marginBottom: "20px",
              textAlign: "center",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {[
            { label: "First Name", name: "firstName", type: "text", placeholder: "Your first name" },
            { label: "Mobile Number", name: "mobileNumber", type: "text", placeholder: "0123456789" },
            { label: "Email", name: "email", type: "email", placeholder: "your@email.com" },
            { label: "Password", name: "password", type: "password", placeholder: "••••••••" },
          ].map((field) => (
            <div key={field.name} style={{ marginBottom: "18px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "6px",
                  color: "#ff1493",
                  fontWeight: "600",
                }}
              >
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                required
                placeholder={field.placeholder}
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "2px solid #ffc0e0",
                  borderRadius: "12px",
                  fontSize: "16px",
                  outline: "none",
                  transition: "all 0.3s",
                  background: "white",
                  color: "black",
                  boxSizing: "border-box",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#ff69b4")}
                onBlur={(e) => (e.target.style.borderColor = "#ffc0e0")}
              />
            </div>
          ))}

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "14px",
              background: "linear-gradient(135deg, #ff69b4, #ff1493)",
              color: "white",
              border: "none",
              borderRadius: "12px",
              fontSize: "17px",
              fontWeight: "600",
              cursor: "pointer",
              boxShadow: "0 4px 20px rgba(255,105,180,0.4)",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.transform = "translateY(-2px)")}
            onMouseLeave={(e) => (e.target.style.transform = "translateY(0)")}
          >
            Sign Up 💖
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            fontSize: "14px",
            color: "#666",
          }}
        >
          Already have an account?{" "}
          <span
            style={{
              color: "#ff1493",
              fontWeight: "600",
              cursor: "pointer",
              textDecoration: "underline",
            }}
            onClick={() => navigate("/")}
          >
            Sign in
          </span>
        </p>
      </div>
    </div>
  );
}