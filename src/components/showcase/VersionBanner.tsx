'use client';

import React from 'react';
import Link from 'next/link';
import { getVersionBundle, LATEST_VERSION } from '../../data/versions';

export interface VersionBannerProps {
  version: string;
  latestHref: string;
}

export const VersionBanner: React.FC<VersionBannerProps> = ({ version, latestHref }) => {
  const bundle = getVersionBundle(version);
  if (bundle.meta.isLatest) {
    return null;
  }

  return (
    <div
      role="status"
      className="mb-6 px-4 py-3 rounded-xl border border-amber-500/40 bg-amber-500/10 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="px-2 py-0.5 rounded-full text-xs font-mono font-semibold bg-amber-500/20 text-amber-700 dark:text-amber-300">
          {bundle.meta.shortLabel}
        </span>
        <span className="text-xs sm:text-sm text-[var(--text-primary)]">
          Viewing older {bundle.meta.shortLabel} docs.
        </span>
      </div>
      <Link
        href={latestHref}
        className="shrink-0 inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent)] text-white hover:opacity-90 transition-opacity no-underline"
      >
        Switch to Latest (v{LATEST_VERSION}) →
      </Link>
    </div>
  );
};
