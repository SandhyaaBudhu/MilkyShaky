import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, Cell } from "recharts";

export default function ManagementReports() {
  const [orders, setOrders] = useState([]);
  const [ordersByDay, setOrdersByDay] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ 
    startDate: "", 
    endDate: "", 
    paymentStatus: "" 
  });
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  // Mock data for demonstration
  useEffect(() => {
    if (!isLoggedIn) return;

    const mockOrders = [
      { _id: "1", orderNumber: "ORD-001", userId: { firstName: "Alice" }, totalAmount: 125.50, paymentMethod: "online", orderDate: "2025-12-01T10:30:00", paymentStatus: "Paid" },
      { _id: "2", orderNumber: "ORD-002", userId: { firstName: "Bob" }, totalAmount: 89.99, paymentMethod: "in-store", orderDate: "2025-12-01T14:20:00", paymentStatus: "Paid" },
      { _id: "3", orderNumber: "ORD-003", userId: { firstName: "Carol" }, totalAmount: 210.00, paymentMethod: "online", orderDate: "2025-12-02T09:15:00", paymentStatus: "Pending" },
      { _id: "4", orderNumber: "ORD-004", userId: { firstName: "David" }, totalAmount: 45.75, paymentMethod: "in-store", orderDate: "2025-12-03T16:45:00", paymentStatus: "Paid" },
      { _id: "5", orderNumber: "ORD-005", userId: { firstName: "Emma" }, totalAmount: 156.20, paymentMethod: "online", orderDate: "2025-12-03T11:00:00", paymentStatus: "Failed" },
      { _id: "6", orderNumber: "ORD-006", userId: { firstName: "Frank" }, totalAmount: 98.50, paymentMethod: "in-store", orderDate: "2025-12-04T13:30:00", paymentStatus: "Paid" },
      { _id: "7", orderNumber: "ORD-007", userId: { firstName: "Grace" }, totalAmount: 175.80, paymentMethod: "online", orderDate: "2025-12-05T10:15:00", paymentStatus: "Paid" },
      { _id: "8", orderNumber: "ORD-008", userId: { firstName: "Henry" }, totalAmount: 67.40, paymentMethod: "online", orderDate: "2025-12-06T15:20:00", paymentStatus: "Pending" },
    ];

    setLoading(true);
    setTimeout(() => {
      let filtered = [...mockOrders];
      
      if (filters.startDate) {
        filtered = filtered.filter(o => new Date(o.orderDate) >= new Date(filters.startDate));
      }
      if (filters.endDate) {
        filtered = filtered.filter(o => new Date(o.orderDate) <= new Date(filters.endDate + "T23:59:59"));
      }
      if (filters.paymentStatus) {
        filtered = filtered.filter(o => o.paymentStatus === filters.paymentStatus);
      }

      setOrders(filtered);

      const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const dayMap = {};
      filtered.forEach(order => {
        const day = dayNames[new Date(order.orderDate).getDay()];
        if (!dayMap[day]) dayMap[day] = { day, orderCount: 0, totalRevenue: 0 };
        dayMap[day].orderCount += 1;
        dayMap[day].totalRevenue += order.totalAmount;
      });
      setOrdersByDay(Object.values(dayMap));
      setLoading(false);
    }, 500);
  }, [isLoggedIn, filters]);

  const handleFilterChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  const clearFilters = () => {
    setFilters({ startDate: "", endDate: "", paymentStatus: "" });
  };

  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  const paidOrders = orders.filter(o => o.paymentStatus === "Paid").length;

  const barColors = ["#ff69b4", "#ff1493", "#ff85c1", "#ff4da6", "#ff5cb8", "#ff3399", "#ff7cc4"];

  if (!isLoggedIn) {
    return (
      <div style={{ width: "100vw", height: "100vh", background: "linear-gradient(135deg, #ffeef8 0%, #ffe0f0 50%, #ffd4e8 100%)", display: "flex", justifyContent: "center", alignItems: "center", fontFamily: "system-ui, -apple-system, sans-serif" }}>
        <div style={{ background: "white", padding: "50px 70px", borderRadius: "32px", boxShadow: "0 25px 70px rgba(255, 105, 180, 0.35)", textAlign: "center", maxWidth: "450px" }}>
          <div style={{ fontSize: "90px", marginBottom: "25px" }}>🔒</div>
          <h2 style={{ fontSize: "32px", fontWeight: "bold", color: "#ff1493", marginBottom: "15px" }}>Access Restricted</h2>
          <p style={{ color: "#999", fontSize: "17px", lineHeight: "1.6" }}>Please login to view management reports and analytics.</p>
          <button style={{ marginTop: "25px", background: "linear-gradient(135deg, #ff69b4, #ff1493)", color: "#000", border: "none", padding: "14px 35px", borderRadius: "16px", fontSize: "16px", fontWeight: "600", cursor: "pointer" }} onClick={() => setIsLoggedIn(true)}>Login Now</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: "100vw", minHeight: "100vh", background: "linear-gradient(135deg, #ffeef8 0%, #ffe0f0 50%, #ffd4e8 100%)", fontFamily: "system-ui, -apple-system, sans-serif", padding: "45px 25px", boxSizing: "border-box" }}>
      
      {/* Header */}
      <div style={{ maxWidth: "1450px", margin: "0 auto 35px auto" }}>
        <div style={{ background: "white", padding: "35px 45px", borderRadius: "28px", boxShadow: "0 12px 45px rgba(255, 105, 180, 0.25)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
              <span style={{ fontSize: "48px" }}>📊</span>
              <div>
                <h1 style={{ fontSize: "44px", fontWeight: "bold", background: "linear-gradient(135deg, #ff69b4, #ff1493)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", margin: 0, lineHeight: 1.2 }}>Management Reports</h1>
                <p style={{ color: "#999", fontSize: "17px", margin: "8px 0 0 0" }}>Comprehensive order analytics & insights 📈✨</p>
              </div>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", background: "linear-gradient(135deg, #fff5fb, #ffe0f0)", padding: "12px 20px", borderRadius: "16px" }}>
              <span style={{ fontSize: "20px" }}>📅</span>
              <span style={{ color: "#ff1493", fontWeight: "600", fontSize: "15px" }}>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{ maxWidth: "1450px", margin: "0 auto 35px auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "25px" }}>
        <div style={{ background: "white", padding: "28px", borderRadius: "24px", boxShadow: "0 10px 40px rgba(255, 105, 180, 0.2)", border: "2px solid #ffe0f0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "12px" }}>
            <div style={{ background: "linear-gradient(135deg, #ff69b4, #ff1493)", width: "50px", height: "50px", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px" }}>📦</div>
            <div>
              <p style={{ color: "#999", fontSize: "13px", margin: 0, fontWeight: "500" }}>Total Orders</p>
              <p style={{ color: "#ff1493", fontSize: "32px", fontWeight: "bold", margin: "4px 0 0 0", lineHeight: 1 }}>{totalOrders}</p>
            </div>
          </div>
        </div>

        <div style={{ background: "white", padding: "28px", borderRadius: "24px", boxShadow: "0 10px 40px rgba(255, 105, 180, 0.2)", border: "2px solid #ffe0f0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "12px" }}>
            <div style={{ background: "linear-gradient(135deg, #ff1493, #c71585)", width: "50px", height: "50px", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px" }}>💰</div>
            <div>
              <p style={{ color: "#999", fontSize: "13px", margin: 0, fontWeight: "500" }}>Total Revenue</p>
              <p style={{ color: "#ff1493", fontSize: "32px", fontWeight: "bold", margin: "4px 0 0 0", lineHeight: 1 }}>R{totalRevenue.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div style={{ background: "white", padding: "28px", borderRadius: "24px", boxShadow: "0 10px 40px rgba(255, 105, 180, 0.2)", border: "2px solid #ffe0f0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "12px" }}>
            <div style={{ background: "linear-gradient(135deg, #ff85c1, #ff69b4)", width: "50px", height: "50px", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px" }}>📊</div>
            <div>
              <p style={{ color: "#999", fontSize: "13px", margin: 0, fontWeight: "500" }}>Avg Order Value</p>
              <p style={{ color: "#ff1493", fontSize: "32px", fontWeight: "bold", margin: "4px 0 0 0", lineHeight: 1 }}>R{avgOrderValue.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div style={{ background: "white", padding: "28px", borderRadius: "24px", boxShadow: "0 10px 40px rgba(255, 105, 180, 0.2)", border: "2px solid #ffe0f0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "12px" }}>
            <div style={{ background: "linear-gradient(135deg, #ff4da6, #ff1493)", width: "50px", height: "50px", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px" }}>✅</div>
            <div>
              <p style={{ color: "#999", fontSize: "13px", margin: 0, fontWeight: "500" }}>Paid Orders</p>
              <p style={{ color: "#ff1493", fontSize: "32px", fontWeight: "bold", margin: "4px 0 0 0", lineHeight: 1 }}>{paidOrders}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div style={{ maxWidth: "1450px", margin: "0 auto 35px auto", background: "white", padding: "32px 38px", borderRadius: "28px", boxShadow: "0 12px 45px rgba(255, 105, 180, 0.25)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "25px" }}>
          <span style={{ fontSize: "28px" }}>🔍</span>
          <h2 style={{ fontSize: "26px", fontWeight: "bold", color: "#ff1493", margin: 0 }}>Filter Reports</h2>
        </div>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "22px", marginBottom: "22px" }}>
          <div>
            <label style={{ display: "block", color: "#666", fontSize: "14px", fontWeight: "600", marginBottom: "10px" }}>
              <span style={{ marginRight: "8px" }}>📅</span>Start Date
            </label>
            <input type="date" name="startDate" value={filters.startDate} onChange={handleFilterChange} style={{ width: "100%", padding: "13px 16px", borderRadius: "14px", border: "2px solid #ffc0e0", fontSize: "15px", fontFamily: "inherit", outline: "none", transition: "all 0.3s", boxSizing: "border-box", color: "#000" }} onFocus={(e) => e.target.style.borderColor = "#ff69b4"} onBlur={(e) => e.target.style.borderColor = "#ffc0e0"} />
          </div>

          <div>
            <label style={{ display: "block", color: "#666", fontSize: "14px", fontWeight: "600", marginBottom: "10px" }}>
              <span style={{ marginRight: "8px" }}>📅</span>End Date
            </label>
            <input type="date" name="endDate" value={filters.endDate} onChange={handleFilterChange} style={{ width: "100%", padding: "13px 16px", borderRadius: "14px", border: "2px solid #ffc0e0", fontSize: "15px", fontFamily: "inherit", outline: "none", transition: "all 0.3s", boxSizing: "border-box", color: "#000" }} onFocus={(e) => e.target.style.borderColor = "#ff69b4"} onBlur={(e) => e.target.style.borderColor = "#ffc0e0"} />
          </div>

          <div>
            <label style={{ display: "block", color: "#666", fontSize: "14px", fontWeight: "600", marginBottom: "10px" }}>
              <span style={{ marginRight: "8px" }}>💳</span>Payment Status
            </label>
            <select name="paymentStatus" value={filters.paymentStatus} onChange={handleFilterChange} style={{ width: "100%", padding: "13px 16px", borderRadius: "14px", border: "2px solid #ffc0e0", fontSize: "15px", fontFamily: "inherit", outline: "none", cursor: "pointer", background: "white", transition: "all 0.3s", boxSizing: "border-box", color: "#000" }} onFocus={(e) => e.target.style.borderColor = "#ff69b4"} onBlur={(e) => e.target.style.borderColor = "#ffc0e0"}>
              <option value="">All Statuses</option>
              <option value="Paid">✅ Paid</option>
              <option value="Pending">⏳ Pending</option>
              <option value="Failed">❌ Failed</option>
            </select>
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <button onClick={clearFilters} style={{ background: "linear-gradient(135deg, #ff69b4, #ff1493)", color: "#000", border: "none", padding: "13px 28px", borderRadius: "14px", fontSize: "15px", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", transition: "transform 0.2s", boxShadow: "0 4px 15px rgba(255, 105, 180, 0.3)" }} onMouseEnter={(e) => e.target.style.transform = "translateY(-2px)"} onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}>
            <span>🔄</span> Clear Filters
          </button>
          {(filters.startDate || filters.endDate || filters.paymentStatus) && (
            <div style={{ background: "linear-gradient(135deg, #fff5fb, #ffe0f0)", padding: "13px 22px", borderRadius: "14px", color: "#ff1493", fontSize: "14px", fontWeight: "600", display: "flex", alignItems: "center", gap: "8px" }}>
              <span>✨</span> Filters Active
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "1450px", margin: "0 auto" }}>
        {loading ? (
          <div style={{ background: "white", padding: "70px", borderRadius: "28px", textAlign: "center", boxShadow: "0 12px 45px rgba(255, 105, 180, 0.25)" }}>
            <div style={{ fontSize: "70px", marginBottom: "25px", animation: "bounce 1s infinite" }}>📊</div>
            <p style={{ fontSize: "22px", color: "#ff1493", fontWeight: "600" }}>Loading reports...</p>
            <style>{`@keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }`}</style>
          </div>
        ) : (
          <>
            {/* Chart Section */}
            <div style={{ background: "white", padding: "35px", borderRadius: "28px", boxShadow: "0 12px 45px rgba(255, 105, 180, 0.25)", marginBottom: "35px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "30px" }}>
                <span style={{ fontSize: "32px" }}>📈</span>
                <h2 style={{ fontSize: "28px", fontWeight: "bold", color: "#ff1493", margin: 0 }}>Orders & Revenue by Day</h2>
              </div>
              {ordersByDay.length === 0 ? (
                <div style={{ textAlign: "center", padding: "50px", color: "#999" }}>
                  <div style={{ fontSize: "70px", marginBottom: "20px" }}>📊</div>
                  <p style={{ fontSize: "19px", fontWeight: "500" }}>No data available for the selected filters</p>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={380}>
                  <BarChart data={ordersByDay} margin={{ top: 25, right: 35, left: 25, bottom: 10 }}>
                    <defs>
                      <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ff69b4" stopOpacity={0.9}/>
                        <stop offset="100%" stopColor="#ff69b4" stopOpacity={0.6}/>
                      </linearGradient>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ff1493" stopOpacity={0.9}/>
                        <stop offset="100%" stopColor="#ff1493" stopOpacity={0.6}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" stroke="#999" style={{ fontSize: "13px", fontWeight: "500" }} />
                    <YAxis stroke="#999" style={{ fontSize: "13px", fontWeight: "500" }} />
                    <Tooltip contentStyle={{ background: "white", border: "2px solid #ff69b4", borderRadius: "14px", padding: "12px 16px", boxShadow: "0 8px 24px rgba(255, 105, 180, 0.25)", color: "#000" }} labelStyle={{ fontWeight: "600", color: "#ff1493", marginBottom: "6px" }} />
                    <Legend wrapperStyle={{ paddingTop: "20px", fontSize: "14px", fontWeight: "600" }} />
                    <Bar dataKey="orderCount" fill="url(#colorOrders)" name="Orders 📦" radius={[10, 10, 0, 0]} />
                    <Bar dataKey="totalRevenue" fill="url(#colorRevenue)" name="Revenue (R) 💰" radius={[10, 10, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>

            {/* Orders Table */}
            <div style={{ background: "white", padding: "35px", borderRadius: "28px", boxShadow: "0 12px 45px rgba(255, 105, 180, 0.25)" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "30px", flexWrap: "wrap", gap: "15px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ fontSize: "32px" }}>📋</span>
                  <h2 style={{ fontSize: "28px", fontWeight: "bold", color: "#ff1493", margin: 0 }}>All Orders</h2>
                </div>
                <div style={{ background: "linear-gradient(135deg, #fff5fb, #ffe0f0)", padding: "10px 18px", borderRadius: "14px", color: "#ff1493", fontSize: "14px", fontWeight: "600" }}>
                  {orders.length} order{orders.length !== 1 ? 's' : ''} found
                </div>
              </div>
              
              {orders.length === 0 ? (
                <div style={{ textAlign: "center", padding: "50px", color: "#999" }}>
                  <div style={{ fontSize: "80px", marginBottom: "20px" }}>🍦</div>
                  <p style={{ fontSize: "20px", fontWeight: "600", color: "#ff1493", marginBottom: "8px" }}>No orders found</p>
                  <p style={{ fontSize: "16px" }}>Try adjusting your filters</p>
                </div>
              ) : (
                <div style={{ overflowX: "auto", borderRadius: "16px", border: "2px solid #ffe0f0" }}>
                  <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0" }}>
                    <thead>
                      <tr style={{ background: "linear-gradient(135deg, #fff5fb, #ffe0f0)" }}>
                        <th style={{ padding: "18px 20px", textAlign: "left", color: "#ff1493", fontWeight: "700", fontSize: "14px", borderBottom: "3px solid #ffc0e0", textTransform: "uppercase", letterSpacing: "0.5px" }}>Order #</th>
                        <th style={{ padding: "18px 20px", textAlign: "left", color: "#ff1493", fontWeight: "700", fontSize: "14px", borderBottom: "3px solid #ffc0e0", textTransform: "uppercase", letterSpacing: "0.5px" }}>Customer</th>
                        <th style={{ padding: "18px 20px", textAlign: "left", color: "#ff1493", fontWeight: "700", fontSize: "14px", borderBottom: "3px solid #ffc0e0", textTransform: "uppercase", letterSpacing: "0.5px" }}>Total</th>
                        <th style={{ padding: "18px 20px", textAlign: "left", color: "#ff1493", fontWeight: "700", fontSize: "14px", borderBottom: "3px solid #ffc0e0", textTransform: "uppercase", letterSpacing: "0.5px" }}>Payment</th>
                        <th style={{ padding: "18px 20px", textAlign: "left", color: "#ff1493", fontWeight: "700", fontSize: "14px", borderBottom: "3px solid #ffc0e0", textTransform: "uppercase", letterSpacing: "0.5px" }}>Status</th>
                        <th style={{ padding: "18px 20px", textAlign: "left", color: "#ff1493", fontWeight: "700", fontSize: "14px", borderBottom: "3px solid #ffc0e0", textTransform: "uppercase", letterSpacing: "0.5px" }}>Date & Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order, index) => (
                        <tr key={order._id} style={{ background: index % 2 === 0 ? "white" : "#fff9fc", transition: "all 0.2s" }} onMouseEnter={(e) => { e.currentTarget.style.background = "#ffe0f0"; e.currentTarget.style.transform = "scale(1.005)"; }} onMouseLeave={(e) => { e.currentTarget.style.background = index % 2 === 0 ? "white" : "#fff9fc"; e.currentTarget.style.transform = "scale(1)"; }}>
                          <td style={{ padding: "16px 20px", color: "#333", fontSize: "14px", fontWeight: "600", borderBottom: "1px solid #ffe0f0" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                              <span style={{ background: "linear-gradient(135deg, #ff69b4, #ff1493)", color: "#000", padding: "4px 10px", borderRadius: "8px", fontSize: "12px", fontWeight: "700" }}>#{order.orderNumber}</span>
                            </div>
                          </td>
                          <td style={{ padding: "16px 20px", color: "#333", fontSize: "15px", borderBottom: "1px solid #ffe0f0", fontWeight: "500" }}>
                            {order.userId?.firstName || "N/A"}
                          </td>
                          <td style={{ padding: "16px 20px", color: "#ff1493", fontSize: "16px", fontWeight: "700", borderBottom: "1px solid #ffe0f0" }}>
                            R{order.totalAmount?.toFixed(2) || "0.00"}
                          </td>
                          <td style={{ padding: "16px 20px", borderBottom: "1px solid #ffe0f0" }}>
                            <span style={{ padding: "8px 14px", background: order.paymentMethod === "online" ? "linear-gradient(135deg, #ffe0f0, #ffc0e0)" : "linear-gradient(135deg, #fff5fb, #ffe0f0)", color: "#ff1493", borderRadius: "10px", fontSize: "13px", fontWeight: "700", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                              {order.paymentMethod === "online" ? "💳 Online" : "🏪 In-Store"}
                            </span>
                          </td>
                          <td style={{ padding: "16px 20px", borderBottom: "1px solid #ffe0f0" }}>
                            <span style={{ padding: "8px 14px", background: order.paymentStatus === "Paid" ? "#d4f4dd" : order.paymentStatus === "Pending" ? "#fff4cc" : "#ffd4d4", color: order.paymentStatus === "Paid" ? "#2d7a3f" : order.paymentStatus === "Pending" ? "#886b00" : "#a62b2b", borderRadius: "10px", fontSize: "13px", fontWeight: "700", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                              {order.paymentStatus === "Paid" ? "✅ Paid" : order.paymentStatus === "Pending" ? "⏳ Pending" : "❌ Failed"}
                            </span>
                          </td>
                          <td style={{ padding: "16px 20px", color: "#666", fontSize: "14px", borderBottom: "1px solid #ffe0f0" }}>
                            {new Date(order.orderDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            <br />
                            <span style={{ fontSize: "12px", color: "#999" }}>{new Date(order.orderDate).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}