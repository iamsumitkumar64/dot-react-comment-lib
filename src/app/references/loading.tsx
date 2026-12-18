export default function ReferencesLoading() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 animate-pulse">
      <div className="h-5 w-48 rounded-full bg-[var(--bg-subtle)] mb-4" />
      <div className="h-9 w-80 rounded-xl bg-[var(--bg-subtle)] mb-2" />
      <div className="h-4 w-2/3 rounded bg-[var(--bg-subtle)] mb-8" />
      <div className="h-24 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="h-80 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
          />
        ))}
      </div>
    </div>
  );
}
