"use client";
import { useApp } from "@/context/AppContext";
import StatCard from "@/components/StatCard";
import Status from "@/components/Status";
import { TypeChart, TrendChart } from "@/components/Charts";
import { TYPES } from "@/lib/stats";

export default function DashboardPage() {
  const { stats, loading, error, reload } = useApp();
  if (loading || error) return <Status loading={loading} error={error} onRetry={reload} />;

  const typeData = TYPES.map((t) => ({ name: t, value: stats.byType[t] }));
  const topAreas = Object.entries(stats.byLocation).sort((a, b) => b[1] - a[1]).slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Impact at a glance</h1>
        <p className="text-sm text-ink/70">Live totals from every record logged by the team.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <StatCard label="Animals helped" value={stats.total} />
        {TYPES.slice(0, 4).map((t) => <StatCard key={t} label={t} value={stats.byType[t]} />)}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card"><h2 className="mb-3 font-semibold">Animals by activity</h2><TypeChart data={typeData} /></section>
        <section className="card"><h2 className="mb-3 font-semibold">Monthly trend</h2><TrendChart data={stats.monthly} /></section>
      </div>

      <section className="card">
        <h2 className="mb-3 font-semibold">Busiest areas</h2>
        {topAreas.length === 0 ? <p className="text-sm">No records yet. Add one on the Records page.</p> : (
          <ul className="space-y-2">
            {topAreas.map(([area, n]) => (
              <li key={area} className="flex items-center gap-3 text-sm">
                <span className="w-32 shrink-0">{area}</span>
                <div className="h-2 flex-1 rounded bg-moss-50"><div className="h-2 rounded bg-saffron-500" style={{ width: `${(n / topAreas[0][1]) * 100}%` }} /></div>
                <span className="w-10 text-right">{n}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
