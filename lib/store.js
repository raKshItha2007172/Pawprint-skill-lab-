// In-memory data store used by the REST API. Resets when the server restarts.
// To persist data, swap these functions for Supabase / MongoDB / Postgres calls.
import { TYPES, ANIMALS } from "./stats";

const AREAS = ["Roopa Nagar", "Vijayanagar", "Kuvempunagar", "Hebbal", "Bogadi"];

function seed() {
  return Array.from({ length: 40 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i * 4);
    return {
      id: `seed-${i}`,
      date: d.toISOString().slice(0, 10),
      type: TYPES[(i * 3) % TYPES.length],
      animal: i % 4 === 0 ? "Cat" : "Dog",
      location: AREAS[i % AREAS.length],
      count: 3 + ((i * 7) % 12),
      notes: "",
    };
  });
}

const g = globalThis;
if (!g.__pawprintRecords) g.__pawprintRecords = seed();

export const listRecords = () => [...g.__pawprintRecords].sort((a, b) => b.date.localeCompare(a.date));

export function validate(body) {
  const b = body || {};
  const count = Number(b.count);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.date || "")) return { error: "Date is required (YYYY-MM-DD)." };
  if (!TYPES.includes(b.type)) return { error: "Choose a valid activity type." };
  if (!ANIMALS.includes(b.animal)) return { error: "Choose a valid animal." };
  if (!String(b.location || "").trim()) return { error: "Location is required." };
  if (!Number.isInteger(count) || count < 1 || count > 1000) return { error: "Count must be a whole number from 1 to 1000." };
  return { value: { date: b.date, type: b.type, animal: b.animal, location: String(b.location).trim(), count, notes: String(b.notes || "").trim() } };
}

export function createRecord(value) {
  const rec = { id: crypto.randomUUID(), ...value };
  g.__pawprintRecords.push(rec);
  return rec;
}

export function updateRecord(id, value) {
  const i = g.__pawprintRecords.findIndex((r) => r.id === id);
  if (i === -1) return null;
  g.__pawprintRecords[i] = { id, ...value };
  return g.__pawprintRecords[i];
}

export function deleteRecord(id) {
  const before = g.__pawprintRecords.length;
  g.__pawprintRecords = g.__pawprintRecords.filter((r) => r.id !== id);
  return g.__pawprintRecords.length < before;
}
