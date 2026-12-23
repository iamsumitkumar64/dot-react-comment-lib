'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  getDocsBasePath,
  getVersionBundle,
  LATEST_VERSION,
  SUPPORTED_VERSIONS,
} from '../../data/versions';
import { useSiteTheme } from './SiteThemeProvider';
import { BrandLogo } from './BrandLogo';
import { StyledSelect } from './StyledSelect';

const PATH_PREFIX_TO_VERSION: Record<string, string> = {
  v1: '1.0.0',
  v2: '1.0.2',
  v3: '3.0.0',
};

export const ShowcaseShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { mode, toggleMode } = useSiteTheme();

  const segments = pathname.split('/').filter(Boolean);
  const activeVersion = PATH_PREFIX_TO_VERSION[segments[0] ?? ''] ?? LATEST_VERSION;
  const activeBundle = getVersionBundle(activeVersion);
  const isVersionedRoute = Boolean(PATH_PREFIX_TO_VERSION[segments[0] ?? '']);
  const basePath = isVersionedRoute ? getDocsBasePath(activeVersion) : '';
  const firstFeatureSlug = activeBundle.features[0]?.slug ?? 'schema-adapters';

  const handleVersionChange = (targetVersion: string) => {
    const targetBase = getDocsBasePath(targetVersion);
    const targetBundle = getVersionBundle(targetVersion);
    const targetFirstSlug = targetBundle.features[0]?.slug ?? 'schema-adapters';

    if (pathname.includes('/features/')) {
      const currentSlug = segments[segments.length - 1];
      const hasSlug = targetBundle.features.some((f) => f.slug === currentSlug);
      router.push(`${targetBase}/features/${hasSlug ? currentSlug : targetFirstSlug}`);
      return;
    }

    if (pathname.endsWith('/references')) {
      router.push(`${targetBase}/references`);
      return;
    }

    if (pathname.endsWith('/playground')) {
      router.push(`${targetBase}/playground`);
      return;
    }

    router.push(`${targetBase}/features/${targetFirstSlug}`);
  };

  const navLinkClass = (active: boolean) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      active
        ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Sticky Glassmorphic Header */}
      <header className="sticky top-0 z-50 h-16 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 backdrop-blur-md shadow-[var(--shadow-card)]">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Brand + Version Switcher */}
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <Link href="/" className="flex items-center gap-2 sm:gap-2.5 min-w-0 no-underline text-inherit">
              <BrandLogo size={32} className="shrink-0 shadow-sm rounded-lg" />
              <span className="font-bold tracking-tight text-xs sm:text-base whitespace-nowrap truncate">
                dot-react-comment-lib
              </span>
            </Link>
            <StyledSelect
              ariaLabel="Select documentation version"
              variant="pill"
              value={activeVersion}
              onChange={handleVersionChange}
              menuClassName="min-w-[215px]"
              options={SUPPORTED_VERSIONS.map((v) => ({
                value: v.version,
                label: v.label,
                description: v.releasedAt,
              }))}
            />
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-1 sm:gap-2 shrink-0">
            <Link href="/" className={`${navLinkClass(pathname === '/')} text-xs sm:text-sm px-2 sm:px-3`}>
              Directory
            </Link>
            <Link
              href={`${basePath}/features/${firstFeatureSlug}`}
              className={`hidden md:inline-flex ${navLinkClass(pathname.includes('/features'))}`}
            >
              Docs
            </Link>
            <Link
              href={`${basePath}/references`}
              className={`${navLinkClass(pathname.endsWith('/references'))} text-xs sm:text-sm px-2 sm:px-3`}
            >
              <span className="sm:hidden">Themes</span>
              <span className="hidden sm:inline">References ({activeBundle.references.length})</span>
            </Link>
            <Link
              href={`${basePath}/playground`}
              className="ml-0.5 sm:ml-1 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-[var(--accent)] text-white hover:opacity-90 transition-opacity"
            >
              Playground
            </Link>

            <div className="h-5 w-px bg-[var(--border-subtle)] mx-1 hidden sm:block" />

            <a
              href="https://www.npmjs.com/package/dot-react-comment-lib"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex px-2 py-1 rounded-md text-xs font-mono font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
            >
              npm
            </a>
            <a
              href="https://github.com/iamsumitkumar64/dot-react-comment-lib"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex px-2 py-1 rounded-md text-xs font-mono font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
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
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Structured Footer */}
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
            <Link href={`${basePath}/references`} className="hover:text-[var(--text-primary)]">
              {activeBundle.references.length} Theme References
            </Link>
            <Link href={`${basePath}/playground`} className="hover:text-[var(--text-primary)]">
              Live Playground
            </Link>
            <a
              href="https://www.npmjs.com/package/dot-react-comment-lib"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-primary)]"
            >
              npm Package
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
