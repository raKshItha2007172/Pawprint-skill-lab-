// Shared loading / error / empty states.
export default function Status({ loading, error, onRetry }) {
  if (loading) return <p className="card text-sm" role="status">Loading data…</p>;
  if (error)
    return (
      <div className="card border-red-200 text-sm text-red-700" role="alert">
        {error} <button className="underline" onClick={onRetry}>Try again</button>
      </div>
    );
  return null;
}
