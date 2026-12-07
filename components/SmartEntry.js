"use client";
import { useState } from "react";
import { useApp } from "@/context/AppContext";

// AI-assisted form filling: paste messy notes, review, then save as records.
export default function SmartEntry() {
  const { addRecord } = useApp();
  const [text, setText] = useState("");
  const [preview, setPreview] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const extract = async () => {
    try {
      setBusy(true); setError(""); setPreview([]);
      const res = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: "extract", text }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      if (!data.records.length) throw new Error("No activities found in those notes.");
      setPreview(data.records);
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  };

  const saveAll = async () => {
    try {
      setBusy(true); setError("");
      for (const r of preview) await addRecord(r);
      setPreview([]); setText("");
    } catch (e) { setError(`Could not save: ${e.message}`); } finally { setBusy(false); }
  };

  return (
    <section className="card space-y-3">
      <div>
        <h2 className="font-semibold">Fill from field notes with AI</h2>
        <p className="text-sm text-ink/70">Paste a WhatsApp update or log entry. AI turns it into records you can review before saving.</p>
      </div>
      <textarea className="input min-h-24" value={text} onChange={(e) => setText(e.target.value)}
        placeholder="Yesterday we sterilized 8 dogs in Hebbal and vaccinated 12 at Roopa Nagar shelter…" />
      <button className="btn-primary" onClick={extract} disabled={busy || !text.trim()}>{busy ? "Working…" : "Extract records"}</button>
      {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
      {preview.length > 0 && (
        <div className="space-y-2">
          <ul className="divide-y divide-moss-100 rounded-lg border border-moss-100 text-sm">
            {preview.map((r, i) => (
              <li key={i} className="px-3 py-2">{r.date} · {r.type} · {r.count} {r.animal.toLowerCase()}(s) · {r.location}</li>
            ))}
          </ul>
          <button className="btn-primary" onClick={saveAll} disabled={busy}>Save {preview.length} record(s)</button>
        </div>
      )}
    </section>
  );
}
