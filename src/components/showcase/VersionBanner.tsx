'use client';

import React from 'react';
import { getVersionBundle, LATEST_VERSION } from '../../data/versions';
import { useDocsVersion } from './DocsVersionProvider';

export interface VersionBannerProps {
  version?: string;
  latestHref?: string;
}

export const VersionBanner: React.FC<VersionBannerProps> = ({ version }) => {
  const { version: contextVersion, setVersion } = useDocsVersion();
  const activeVersion = version ?? contextVersion;
  const bundle = getVersionBundle(activeVersion);

  if (bundle.meta.isLatest) {
    return null;
  }

  return (
    <div
      role="status"
      className="mb-6 px-4 py-3 rounded-xl border border-neutral-400/35 bg-neutral-500/10 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="px-2 py-0.5 rounded-full text-xs font-mono font-semibold bg-neutral-500/20 text-neutral-500 dark:text-neutral-400 border border-neutral-400/30">
          {bundle.meta.shortLabel} · Deprecated
        </span>
        <span className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
          {bundle.meta.summary} Run <code className="font-mono text-xs">npm install dot-react-comment-lib@latest</code> to upgrade.
        </span>
      </div>
      <button
        type="button"
        onClick={() => setVersion(LATEST_VERSION)}
        className="shrink-0 inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent)] text-white hover:opacity-90 transition-opacity cursor-pointer border-0"
      >
        Upgrade to v{LATEST_VERSION} →
      </button>
    </div>
  );
};
