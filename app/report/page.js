"use client";
import { useState } from "react";
import { useApp } from "@/context/AppContext";
import Status from "@/components/Status";

const AUDIENCES = ["Corporate CSR sponsor", "Individual donors", "Municipal authority", "Volunteers"];

export default function ReportPage() {
  const { records, loading, error, reload } = useApp();
  const [audience, setAudience] = useState(AUDIENCES[0]);
  const [report, setReport] = useState("");
  const [busy, setBusy] = useState(false);
  const [aiError, setAiError] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    try {
      setBusy(true); setAiError(""); setReport(""); setCopied(false);
      const res = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: "report", records, audience }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setReport(data.report);
    } catch (e) { setAiError(e.message); } finally { setBusy(false); }
  };

  const copy = async () => { await navigator.clipboard.writeText(report); setCopied(true); };

  if (loading || error) return <Status loading={loading} error={error} onRetry={reload} />;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">AI impact report</h1>
        <p className="text-sm text-ink/70">Write a ready-to-send summary from your live data, tuned to who will read it.</p>
      </div>
      <div className="card flex flex-wrap items-end gap-3">
        <div className="min-w-56">
          <label className="label" htmlFor="aud">Who is it for?</label>
          <select id="aud" className="input" value={audience} onChange={(e) => setAudience(e.target.value)}>
            {AUDIENCES.map((a) => <option key={a}>{a}</option>)}
          </select>
        </div>
        <button className="btn-primary" onClick={generate} disabled={busy}>{busy ? "Writing report…" : "Generate report"}</button>
      </div>
      {aiError && <p className="card border-red-200 text-sm text-red-700" role="alert">{aiError}</p>}
      {report && (
        <article className="card space-y-3">
          <p className="whitespace-pre-wrap leading-relaxed">{report}</p>
          <button className="btn-ghost" onClick={copy}>{copied ? "Copied" : "Copy report"}</button>
        </article>
      )}
    </div>
  );
}
