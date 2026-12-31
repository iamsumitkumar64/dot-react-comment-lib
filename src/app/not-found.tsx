import Link from 'next/link';
import { BrandLogo } from '../components/showcase/BrandLogo';
import { REFERENCE_PRESETS } from '../data/referencePresets';

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
      <div className="inline-flex items-center justify-center mb-6">
        <BrandLogo size={56} className="shadow-md rounded-2xl" />
      </div>

      <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[var(--accent-soft)] text-[var(--accent)] mb-4">
        404 · Route Not Found
      </div>

      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
        This comment thread doesn&apos;t exist
      </h1>
      <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-lg mx-auto mb-8 leading-relaxed">
        The page or feature route you requested could not be found. Jump back to the Feature Directory, explore the {REFERENCE_PRESETS.length} UI Theme References, or test props in the Live Playground.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-[var(--accent)] text-white hover:opacity-90 transition-opacity no-underline"
        >
          Feature Directory
        </Link>
        <Link
          href="/features/schema-adapters"
          className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] transition-colors no-underline text-[var(--text-primary)]"
        >
          DB Schema &amp; Docs
        </Link>
        <Link
          href="/references"
          className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] transition-colors no-underline text-[var(--text-primary)]"
        >
          {REFERENCE_PRESETS.length} Theme References
        </Link>
        <Link
          href="/playground"
          className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] transition-colors no-underline text-[var(--text-primary)]"
        >
          Live Playground
        </Link>
      </div>
    </div>
  );
}
