import { useEffect, useState } from "react";
import axios from "axios";
import { normalizeLookups } from "../utils/normalizeLookups";

export function useLookups(user) {
  const [lookups, setLookups] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAll = async () => {
    if (!user?.token) return;

    setLoading(true);
    try {
      const [cfgRes, lookupRes] = await Promise.all([
        axios.get("http://localhost:5000/api/config", {
          headers: { Authorization: `Bearer ${user.token}` }
        }),
        axios.get("http://localhost:5000/api/lookups", {
          headers: { Authorization: `Bearer ${user.token}` }
        })
      ]);

      const combined = [...cfgRes.data, ...lookupRes.data];
      const normalized = normalizeLookups(combined);

      setLookups(normalized);
    } catch (err) {
      console.error("Error fetching lookups:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAll();
  }, [user?.token]);

  return { lookups, fetchAll, loading };
}
