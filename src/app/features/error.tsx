'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function FeaturesError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
      <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-semibold bg-red-500/10 text-red-500 mb-4">
        Feature Docs Error
      </div>
      <h2 className="text-2xl font-bold mb-2">Could not load this feature guide</h2>
      <p className="text-sm text-[var(--text-secondary)] mb-6">
        {error.message || 'An unexpected error occurred while loading the feature demo.'}
      </p>
      <div className="flex justify-center gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--accent)] text-white hover:opacity-90 cursor-pointer"
        >
          Retry
        </button>
        <Link
          href="/"
          className="px-4 py-2 rounded-xl text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] no-underline text-[var(--text-primary)]"
        >
          All Features
        </Link>
      </div>
    </div>
  );
}
