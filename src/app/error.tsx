'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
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
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
      <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-semibold bg-red-500/10 text-red-500 mb-4">
        Runtime Error
      </div>
      <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
        Something went wrong while rendering this view
      </h1>
      <p className="text-sm text-[var(--text-secondary)] mb-6 leading-relaxed">
        {error.message || 'An unexpected error occurred in the showcase.'}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--accent)] text-white hover:opacity-90 cursor-pointer"
        >
          Try again
        </button>
        <Link
          href="/"
          className="px-4 py-2 rounded-xl text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] no-underline text-[var(--text-primary)]"
        >
          Return to Directory
        </Link>
      </div>
    </div>
  );
}
