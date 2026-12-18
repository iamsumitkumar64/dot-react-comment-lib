export default function PlaygroundLoading() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 animate-pulse">
      <div className="h-8 w-64 rounded-xl bg-[var(--bg-subtle)] mb-2" />
      <div className="h-4 w-96 max-w-full rounded bg-[var(--bg-subtle)] mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-6">
        <div className="h-[460px] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
        <div className="h-[460px] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
      </div>
    </div>
  );
}
