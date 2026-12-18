export default function Loading() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 animate-pulse">
      <div className="h-6 w-44 rounded-full bg-[var(--bg-subtle)] mb-4" />
      <div className="h-10 w-3/4 max-w-xl rounded-xl bg-[var(--bg-subtle)] mb-3" />
      <div className="h-4 w-2/3 max-w-lg rounded-lg bg-[var(--bg-subtle)] mb-10" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="h-44 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3"
          >
            <div className="h-4 w-24 rounded-full bg-[var(--bg-subtle)]" />
            <div className="h-5 w-3/4 rounded-lg bg-[var(--bg-subtle)]" />
            <div className="h-3 w-full rounded bg-[var(--bg-subtle)]" />
            <div className="h-3 w-5/6 rounded bg-[var(--bg-subtle)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
