'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getVersionBundle, SUPPORTED_VERSIONS } from '../../data/versions';
import { BrandLogo } from './BrandLogo';
import { useDocsVersion } from './DocsVersionProvider';
import { useSiteTheme } from './SiteThemeProvider';
import shellStyles from './ShowcaseShell.module.css';
import { StyledSelect } from './StyledSelect';

export const ShowcaseShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const { mode, toggleMode } = useSiteTheme();
  const { version: activeVersion, setVersion } = useDocsVersion();
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const drawerOpen = drawerPath === pathname;

  const activeBundle = getVersionBundle(activeVersion);
  const firstFeatureSlug = activeBundle.features[0]?.slug ?? 'schema-adapters';

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerPath(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const versionOptions = SUPPORTED_VERSIONS.map((v) => ({
    value: v.version,
    label: v.shortLabel,
    badge: v.status === 'latest' ? 'Latest' : v.status === 'supported' ? 'Active v3' : 'Stopped',
    muted: v.status === 'eol',
  }));

  const navLinkClass = (active: boolean) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      active
        ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
    }`;

  return (
    <div className={shellStyles.shell}>
      <header className={shellStyles.header}>
        <div className={shellStyles.headerInner}>
          <div className={shellStyles.brandGroup}>
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerPath(pathname)}
              className={shellStyles.hamburger}
            >
              <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>

            <Link href="/" className={shellStyles.brandLink}>
              <BrandLogo size={30} className="shrink-0 shadow-sm rounded-lg" />
              <span className={shellStyles.brandTitle}>dot-react-comment-lib</span>
            </Link>

            <div className={shellStyles.desktopVersionWrap}>
              <StyledSelect
                ariaLabel="Select documentation version"
                variant="pill"
                value={activeVersion}
                onChange={setVersion}
                menuClassName="min-w-[210px]"
                options={versionOptions}
              />
            </div>
          </div>

          <nav className={shellStyles.desktopNav}>
            <Link href="/" className={navLinkClass(pathname === '/')}>
              Directory
            </Link>
            <Link
              href={`/features/${firstFeatureSlug}`}
              className={navLinkClass(pathname.includes('/features'))}
            >
              Docs
            </Link>
            <Link href="/references" className={navLinkClass(pathname.endsWith('/references'))}>
              References ({activeBundle.references.length})
            </Link>
            <Link
              href="/playground"
              className="ml-1 px-3.5 py-1.5 rounded-lg text-sm font-semibold bg-[var(--accent)] text-white hover:opacity-90 transition-opacity no-underline"
            >
              Playground
            </Link>

            <div className="h-5 w-px bg-[var(--border-subtle)] mx-1" />

            <a
              href="https://www.npmjs.com/package/dot-react-comment-lib"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 py-1 rounded-md text-xs font-mono font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] no-underline"
            >
              npm
            </a>
            <a
              href="https://github.com/iamsumitkumar64/dot-react-comment-lib"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 py-1 rounded-md text-xs font-mono font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] no-underline"
            >
              GitHub
            </a>

            <button
              type="button"
              onClick={toggleMode}
              aria-label="Toggle color theme"
              className="ml-1 w-8 h-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] flex items-center justify-center text-sm cursor-pointer transition-colors"
            >
              {mode === 'dark' ? '☀️' : '🌙'}
            </button>
          </nav>

          <div className={shellStyles.mobileRightActions}>
            <Link
              href="/playground"
              className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--accent)] text-white no-underline"
            >
              Playground
            </Link>
            <button
              type="button"
              onClick={toggleMode}
              aria-label="Toggle color theme"
              className="w-8 h-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-center text-sm cursor-pointer"
            >
              {mode === 'dark' ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <>
          <div
            className={shellStyles.drawerBackdrop}
            onClick={() => setDrawerPath(null)}
            aria-hidden="true"
          />
          <aside
            className={shellStyles.drawer}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className={shellStyles.drawerHeader}>
              <div className="flex items-center gap-2 min-w-0">
                <BrandLogo size={26} />
                <span className="font-bold text-sm truncate">dot-react-comment-lib</span>
              </div>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setDrawerPath(null)}
                className={shellStyles.drawerClose}
              >
                ✕
              </button>
            </div>

            <div className={shellStyles.drawerSectionLabel}>Documentation Version</div>
            <StyledSelect
              ariaLabel="Select documentation version"
              value={activeVersion}
              onChange={(val) => {
                setVersion(val);
              }}
              className="w-full"
              menuClassName="w-full"
              options={versionOptions}
            />

            <div className={shellStyles.drawerSectionLabel}>Navigation</div>
            <nav className={shellStyles.drawerNav}>
              <Link
                href="/"
                onClick={() => setDrawerPath(null)}
                className={`${shellStyles.drawerLink} ${pathname === '/' ? shellStyles.drawerLinkActive : ''}`}
              >
                <span>Feature Directory</span>
              </Link>
              <Link
                href={`/features/${firstFeatureSlug}`}
                onClick={() => setDrawerPath(null)}
                className={`${shellStyles.drawerLink} ${pathname.includes('/features') ? shellStyles.drawerLinkActive : ''}`}
              >
                <span>Feature Docs ({activeBundle.features.length})</span>
              </Link>
              <Link
                href="/references"
                onClick={() => setDrawerPath(null)}
                className={`${shellStyles.drawerLink} ${pathname.endsWith('/references') ? shellStyles.drawerLinkActive : ''}`}
              >
                <span>Theme References ({activeBundle.references.length})</span>
              </Link>
              <Link
                href="/playground"
                onClick={() => setDrawerPath(null)}
                className={`${shellStyles.drawerLink} ${pathname.endsWith('/playground') ? shellStyles.drawerLinkActive : ''}`}
              >
                <span>Live Playground</span>
              </Link>
            </nav>

            <div className={shellStyles.drawerFooter}>
              <a
                href="https://www.npmjs.com/package/dot-react-comment-lib"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-2 rounded-lg text-xs font-mono font-semibold border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)] no-underline"
              >
                npm
              </a>
              <a
                href="https://github.com/iamsumitkumar64/dot-react-comment-lib"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-2 rounded-lg text-xs font-mono font-semibold border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)] no-underline"
              >
                GitHub
              </a>
            </div>
          </aside>
        </>
      )}

      <main className={shellStyles.main}>{children}</main>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] mt-16 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <BrandLogo size={22} />
              <div className="font-bold text-sm">dot-react-comment-lib</div>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              MIT Licensed · Nested threaded comments for React 18/19 &amp; Next.js App Router.
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs font-semibold text-[var(--text-secondary)]">
            <Link href="/" className="hover:text-[var(--text-primary)]">
              Feature Directory
            </Link>
            <Link href="/references" className="hover:text-[var(--text-primary)]">
              {activeBundle.references.length} Theme References
            </Link>
            <Link href="/playground" className="hover:text-[var(--text-primary)]">
              Live Playground
            </Link>
            <a
              href="https://www.npmjs.com/package/dot-react-comment-lib"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-primary)]"
            >
              NPM Package
            </a>
            <a
              href="https://github.com/iamsumitkumar64/dot-react-comment-lib"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-primary)]"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
