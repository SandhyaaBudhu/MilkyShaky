import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";

export default function ConfigManager() {
  const { user } = useAuth();
  const [configs, setConfigs] = useState([]);

  const [newConfig, setNewConfig] = useState({
    configKey: "",
    type: "",
    configValue: "",
  });

  const [editingKey, setEditingKey] = useState(null);
  const [editingValue, setEditingValue] = useState("");

  useEffect(() => {
    fetchConfigs();
  }, []);

  const fetchConfigs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/config", {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      setConfigs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAdd = async () => {
    if (!newConfig.configKey || !newConfig.type || !newConfig.configValue) {
      alert("All fields required");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/config",
        newConfig,
        { headers: { Authorization: `Bearer ${user?.token}` } }
      );

      setNewConfig({ configKey: "", type: "", configValue: "" });
      fetchConfigs();
    } catch (err) {
      alert("Error adding config");
    }
  };

  const handleDelete = async (key) => {
    if (!window.confirm("Delete config?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/config/${key}`, {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      fetchConfigs();
    } catch (err) {
      alert("Delete failed");
    }
  };

  const handleSave = async (key) => {
    try {
      await axios.put(
        `http://localhost:5000/api/config/${key}`,
        { configValue: editingValue },
        { headers: { Authorization: `Bearer ${user?.token}` } }
      );
      setEditingKey(null);
      fetchConfigs();
    } catch {
      alert("Update failed");
    }
  };

  // -----------------------------------
  // PERFECT LAYOUT — FORCED CENTER
  // -----------------------------------

  const pageWrapper = {
    width: "100vw",
    minHeight: "100vh",
    background: "#fff0f7",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: "50px",
  };

  const container = {
    width: "520px",
    maxWidth: "90%",
  };

  const card = {
    background: "white",
    padding: "20px",
    borderRadius: "16px",
    boxShadow: "0 8px 18px rgba(255,105,180,0.18)",
    border: "1px solid #ffd1e8",
    marginBottom: "25px",
    color: "black",
  };

  const input = {
    width: "100%",
    maxWidth: "100%",
    padding: "12px 14px",
    border: "2px solid #ffc0e0",
    borderRadius: "10px",
    fontSize: "16px",
    marginBottom: "14px",
    outline: "none",
    background: "white",
    color: "black",
    boxSizing: "border-box",
  };

  // 🔥 UPDATED — Same width as input
  const select = {
    ...input,
    appearance: "none",
    backgroundColor: "white",
    color: "black",
  };

  const label = {
    fontWeight: "600",
    display: "block",
    marginBottom: "6px",
    color: "#ff1493",
  };

  const btn = {
    padding: "10px 16px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
  };

  return (
    <div style={pageWrapper}>
      <div style={container}>
        
        <h1
          style={{
            textAlign: "center",
            fontSize: "32px",
            marginBottom: "30px",
            background: "linear-gradient(135deg, #ff69b4, #ff1493)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "900",
          }}
        >
          System Configurations 💖
        </h1>

        {/* ADD NEW CONFIG */}
        <div style={card}>
          <h2
            style={{
              fontSize: "22px",
              color: "#ff1493",
              fontWeight: "700",
              marginBottom: "15px",
            }}
          >
            Add New Configuration
          </h2>

          <label style={label}>Name</label>
          <input
            style={input}
            value={newConfig.configKey}
            onChange={(e) =>
              setNewConfig({ ...newConfig, configKey: e.target.value })
            }
          />

          <label style={label}>Type</label>
          <select
            style={select}
            value={newConfig.type}
            onChange={(e) =>
              setNewConfig({ ...newConfig, type: e.target.value })
            }
          >
            <option value="">Select Type</option>
            <option value="Flavour">Flavour</option>
            <option value="Topping">Topping</option>
            <option value="VAT">VAT</option>
            <option value="MaxDrinks">Max Drinks</option>
            <option value="MinDrinks">Min Drinks</option>
          </select>

          <label style={label}>Value</label>
          <input
            style={input}
            value={newConfig.configValue}
            onChange={(e) =>
              setNewConfig({ ...newConfig, configValue: e.target.value })
            }
          />

          <button
            style={{
              ...btn,
              width: "100%",
              background: "linear-gradient(135deg,#ff69b4,#ff1493)",
              color: "white",
              marginTop: "10px",
            }}
            onClick={handleAdd}
          >
            Add Configuration
          </button>
        </div>

        {/* EXISTING CONFIGS */}
        <h2
          style={{
            color: "#ff1493",
            fontSize: "24px",
            fontWeight: "700",
            marginBottom: "10px",
          }}
        >
          Existing Configurations
        </h2>

        {configs.map((cfg) => (
          <div key={cfg._id} style={card}>
            <h3
              style={{
                fontSize: "20px",
                fontWeight: "700",
                color: "#ff69b4",
                marginBottom: "10px",
              }}
            >
              {cfg.configKey}
            </h3>

            {editingKey === cfg.configKey ? (
              <>
                <input
                  style={input}
                  value={editingValue}
                  onChange={(e) => setEditingValue(e.target.value)}
                />

                <button
                  style={{
                    ...btn,
                    background: "#ff1493",
                    color: "white",
                    marginRight: "10px",
                  }}
                  onClick={() => handleSave(cfg.configKey)}
                >
                  Save
                </button>

                <button
                  style={{
                    ...btn,
                    background: "#ffc0e0",
                    color: "#333",
                  }}
                  onClick={() => setEditingKey(null)}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <p style={{ fontSize: "17px", color: "black" }}>
                  <strong>Value:</strong> {cfg.configValue}
                </p>

                <div style={{ marginTop: "10px" }}>
                  <button
                    style={{
                      ...btn,
                      background: "#ff69b4",
                      color: "white",
                      marginRight: "10px",
                    }}
                    onClick={() => {
                      setEditingKey(cfg.configKey);
                      setEditingValue(cfg.configValue);
                    }}
                  >
                    Edit
                  </button>

                  <button
                    style={{
                      ...btn,
                      background: "#ffd1e8",
                      color: "#a0002f",
                    }}
                    onClick={() => handleDelete(cfg.configKey)}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
