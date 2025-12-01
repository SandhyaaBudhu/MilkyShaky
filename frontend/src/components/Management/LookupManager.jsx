import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";

export default function LookupManager() {
  const { user } = useAuth();
  const [lookups, setLookups] = useState([]);
  const [newLookup, setNewLookup] = useState({ lookupType: "", lookupValue: "", price: 0 });

  // Fetch lookups from backend
  const fetchLookups = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/lookups", {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      setLookups(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user?.token) fetchLookups();
  }, [user?.token]);

  const addLookup = async () => {
    if (!user?.token) return;
    try {
      await axios.post("http://localhost:5000/api/lookups", newLookup, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setNewLookup({ lookupType: "", lookupValue: "", price: 0 });
      fetchLookups();
    } catch (err) {
      console.error(err);
      alert("Failed to add lookup");
    }
  };

  const updateLookup = async (id, updated) => {
    if (!user?.token) return;
    try {
      await axios.put(`http://localhost:5000/api/lookups/${id}`, updated, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      fetchLookups();
    } catch (err) {
      console.error(err);
      alert("Failed to update lookup");
    }
  };

  const deleteLookup = async (id) => {
    if (!user?.token) return;
    try {
      await axios.delete(`http://localhost:5000/api/lookups/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      fetchLookups();
    } catch (err) {
      console.error(err);
      alert("Failed to delete lookup");
    }
  };

  return (
    <div className="p-6 bg-pink-50 rounded-2xl shadow-lg max-w-4xl mx-auto">
      <h1 className="text-2xl text-pink-700 font-bold mb-4">Lookup Manager</h1>

      {/* Add new */}
      <div className="mb-4 flex gap-2 items-center">
        <input
          placeholder="Type"
          className="p-2 border rounded-lg"
          value={newLookup.lookupType}
          onChange={(e) => setNewLookup({ ...newLookup, lookupType: e.target.value })}
        />
        <input
          placeholder="Value"
          className="p-2 border rounded-lg"
          value={newLookup.lookupValue}
          onChange={(e) => setNewLookup({ ...newLookup, lookupValue: e.target.value })}
        />
        <input
          placeholder="Price"
          type="number"
          className="p-2 border rounded-lg w-20"
          value={newLookup.price}
          onChange={(e) => setNewLookup({ ...newLookup, price: parseFloat(e.target.value) })}
        />
        <button className="bg-pink-500 text-white p-2 rounded-xl" onClick={addLookup}>
          Add
        </button>
      </div>

      {/* Existing lookups */}
      {lookups.map((l) => (
        <div key={l._id} className="mb-2 flex items-center gap-2">
          <span className="font-semibold text-pink-600">{l.lookupType}:</span>
          <input
            type="text"
            value={l.lookupValue}
            className="border p-1 rounded-lg flex-1"
            onChange={(e) => updateLookup(l._id, { ...l, lookupValue: e.target.value })}
          />
          <input
            type="number"
            value={l.price}
            className="border p-1 rounded-lg w-20"
            onChange={(e) => updateLookup(l._id, { ...l, price: parseFloat(e.target.value) })}
          />
          <button className="bg-red-500 text-white p-1 rounded-lg" onClick={() => deleteLookup(l._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
