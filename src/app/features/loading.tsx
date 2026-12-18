export default function FeaturesLoading() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 animate-pulse">
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 items-start">
        <div className="hidden lg:block h-[480px] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3">
          <div className="h-4 w-28 rounded bg-[var(--bg-subtle)]" />
          {Array.from({ length: 10 }).map((_, idx) => (
            <div key={idx} className="h-7 w-full rounded-lg bg-[var(--bg-subtle)]" />
          ))}
        </div>
        <div className="space-y-6">
          <div className="h-40 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-3">
            <div className="h-4 w-40 rounded bg-[var(--bg-subtle)]" />
            <div className="h-8 w-2/3 rounded-lg bg-[var(--bg-subtle)]" />
            <div className="h-4 w-5/6 rounded bg-[var(--bg-subtle)]" />
          </div>
          <div className="h-72 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
        </div>
      </div>
    </div>
  );
}
