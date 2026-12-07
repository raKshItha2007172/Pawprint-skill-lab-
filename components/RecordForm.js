"use client";
import { useState } from "react";
import { TYPES, ANIMALS } from "@/lib/stats";

const empty = { date: new Date().toISOString().slice(0, 10), type: TYPES[0], animal: ANIMALS[0], location: "", count: 1, notes: "" };

export default function RecordForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial || empty);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState("");

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.date) e.date = "Pick a date.";
    if (!form.location.trim()) e.location = "Enter the area or shelter.";
    const n = Number(form.count);
    if (!Number.isInteger(n) || n < 1 || n > 1000) e.count = "Enter a whole number from 1 to 1000.";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length) return;
    try {
      setSaving(true);
      setServerError("");
      await onSubmit({ ...form, count: Number(form.count) });
      if (!initial) setForm(empty);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const field = (name, label, input) => (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      {input}
      {errors[name] && <p className="mt-1 text-xs text-red-700">{errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="card grid gap-4 sm:grid-cols-2 lg:grid-cols-3" noValidate>
      {field("date", "Date", <input id="date" name="date" type="date" className="input" value={form.date} onChange={set} />)}
      {field("type", "Activity", (
        <select id="type" name="type" className="input" value={form.type} onChange={set}>
          {TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      ))}
      {field("animal", "Animal", (
        <select id="animal" name="animal" className="input" value={form.animal} onChange={set}>
          {ANIMALS.map((a) => <option key={a}>{a}</option>)}
        </select>
      ))}
      {field("location", "Area or shelter", <input id="location" name="location" className="input" value={form.location} onChange={set} placeholder="e.g. Roopa Nagar" />)}
      {field("count", "Number of animals", <input id="count" name="count" type="number" className="input" value={form.count} onChange={set} />)}
      {field("notes", "Notes (optional)", <input id="notes" name="notes" className="input" value={form.notes} onChange={set} />)}
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2 lg:col-span-3">
        <button className="btn-primary" disabled={saving}>{saving ? "Saving…" : initial ? "Save changes" : "Add record"}</button>
        {onCancel && <button type="button" className="btn-ghost" onClick={onCancel}>Cancel</button>}
        {serverError && <p className="text-sm text-red-700" role="alert">{serverError}</p>}
      </div>
    </form>
  );
}
