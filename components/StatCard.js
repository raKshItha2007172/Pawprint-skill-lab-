export default function StatCard({ label, value, hint }) {
  return (
    <div className="card">
      <p className="text-sm text-moss-600">{label}</p>
      <p className="mt-1 text-3xl font-bold">{value.toLocaleString("en-IN")}</p>
      {hint && <p className="mt-1 text-xs text-ink/60">{hint}</p>}
    </div>
  );
}
