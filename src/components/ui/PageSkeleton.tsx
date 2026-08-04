export default function PageSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="space-y-3 animate-pulse">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card h-24 bg-slate-100 dark:bg-navy-700/60" />
        ))}
      </div>
      <div className="card p-4 space-y-3">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="h-10 rounded-lg bg-slate-100 dark:bg-navy-700/60" />
        ))}
      </div>
    </div>
  );
}
