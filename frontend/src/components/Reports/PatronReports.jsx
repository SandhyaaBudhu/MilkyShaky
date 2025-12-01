import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";


export default function PatronReports() {
  const auth = useAuth();
  const user = auth?.user; 
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user || !user.token) return; // don't fetch if no user

    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/orders/my-orders", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setOrders(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchOrders();
  }, [user]); // re-run when user changes

  if (!user) {
    return <p className="text-center text-pink-600">Please log in to view your orders</p>;
  }

  return (
    <div className="p-6 bg-pink-50 rounded-2xl shadow-lg max-w-4xl mx-auto">
      <h1 className="text-2xl text-pink-700 font-bold mb-4">My Orders</h1>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        orders.map((o) => (
          <div key={o._id} className="p-3 mb-3 bg-white rounded-xl shadow-sm">
            <p><strong>Order ID:</strong> {o._id}</p>
            <p><strong>Total:</strong> {o.totalAmount}</p>
            <p><strong>Status:</strong> {o.status || "Completed"}</p>
            <p><strong>Pickup:</strong> {new Date(o.pickupTime).toLocaleString()}</p>
          </div>
        ))
      )}
    </div>
  );
}
