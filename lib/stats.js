export const TYPES = ["Sterilization", "Vaccination", "Rescue", "Treatment", "Adoption"];
export const ANIMALS = ["Dog", "Cat", "Other"];

// Aggregate raw records into totals used by charts, cards and the AI report.
export function summarize(records) {
  const byType = Object.fromEntries(TYPES.map((t) => [t, 0]));
  const byLocation = {};
  const monthly = {};
  let total = 0;
  for (const r of records) {
    const n = Number(r.count) || 0;
    total += n;
    byType[r.type] = (byType[r.type] || 0) + n;
    byLocation[r.location] = (byLocation[r.location] || 0) + n;
    const m = String(r.date).slice(0, 7);
    monthly[m] = (monthly[m] || 0) + n;
  }
  const monthlySeries = Object.entries(monthly)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, count]) => ({ month, count }));
  return { total, byType, byLocation, monthly: monthlySeries };
}
