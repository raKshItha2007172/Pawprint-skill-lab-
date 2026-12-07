"use client";
import { useState } from "react";
import { useApp } from "@/context/AppContext";
import RecordForm from "@/components/RecordForm";
import SmartEntry from "@/components/SmartEntry";
import Status from "@/components/Status";
import { TYPES } from "@/lib/stats";

export default function RecordsPage() {
  const { records, loading, error, reload, addRecord, updateRecord, deleteRecord } = useApp();
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [actionError, setActionError] = useState("");

  const visible = records.filter(
    (r) => (filter === "All" || r.type === filter) && r.location.toLowerCase().includes(query.toLowerCase())
  );

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    try { setActionError(""); await deleteRecord(id); } catch (e) { setActionError(e.message); }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Records</h1>
      <SmartEntry />
      <section>
        <h2 className="mb-2 font-semibold">Add a record manually</h2>
        <RecordForm onSubmit={addRecord} />
      </section>

      <section className="space-y-3">
        <div className="flex flex-wrap gap-3">
          <input className="input max-w-xs" placeholder="Search by area" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search by area" />
          <select className="input max-w-xs" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by activity">
            {["All", ...TYPES].map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        {actionError && <p className="text-sm text-red-700" role="alert">{actionError}</p>}
        <Status loading={loading} error={error} onRetry={reload} />

        {!loading && !error && (
          visible.length === 0 ? <p className="card text-sm">No records match. Change the filters or add a record above.</p> : (
            <div className="card overflow-x-auto p-0">
              <table className="w-full text-left text-sm">
                <thead className="bg-moss-50 text-moss-700">
                  <tr>{["Date", "Activity", "Animal", "Area", "Count", ""].map((h) => <th key={h} className="px-4 py-2 font-medium">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {visible.map((r) =>
                    editingId === r.id ? (
                      <tr key={r.id}><td colSpan={6} className="p-3">
                        <RecordForm initial={r} onCancel={() => setEditingId(null)} onSubmit={async (d) => { await updateRecord(r.id, d); setEditingId(null); }} />
                      </td></tr>
                    ) : (
                      <tr key={r.id} className="border-t border-moss-100">
                        <td className="px-4 py-2 whitespace-nowrap">{r.date}</td>
                        <td className="px-4 py-2">{r.type}</td>
                        <td className="px-4 py-2">{r.animal}</td>
                        <td className="px-4 py-2">{r.location}</td>
                        <td className="px-4 py-2">{r.count}</td>
                        <td className="flex gap-2 px-4 py-2">
                          <button className="btn-ghost" onClick={() => setEditingId(r.id)}>Edit</button>
                          <button className="btn-danger" onClick={() => handleDelete(r.id)}>Delete</button>
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          )
        )}
      </section>
    </div>
  );
}
