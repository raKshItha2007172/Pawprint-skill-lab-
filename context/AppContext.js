"use client";
import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { summarize } from "@/lib/stats";

const AppContext = createContext(null);

async function api(url, options) {
  const res = await fetch(url, { headers: { "Content-Type": "application/json" }, ...options });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}

export function AppProvider({ children }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setRecords(await api("/api/records"));
      setError("");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const addRecord = async (data) => {
    const created = await api("/api/records", { method: "POST", body: JSON.stringify(data) });
    setRecords((prev) => [created, ...prev]);
  };
  const updateRecord = async (id, data) => {
    const updated = await api(`/api/records/${id}`, { method: "PUT", body: JSON.stringify(data) });
    setRecords((prev) => prev.map((r) => (r.id === id ? updated : r)));
  };
  const deleteRecord = async (id) => {
    await api(`/api/records/${id}`, { method: "DELETE" });
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  const stats = useMemo(() => summarize(records), [records]);

  return (
    <AppContext.Provider value={{ records, stats, loading, error, reload: load, addRecord, updateRecord, deleteRecord }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
