'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  getDocsBasePath,
  getFeatureForVersion,
  getVersionBundle,
  LATEST_VERSION,
} from '../../data/versions';
import { CATEGORY_EMOJI } from './FeatureCard';
import { CodeBlock } from './CodeBlock';
import { useDocsVersion } from './DocsVersionProvider';
import { EdgeCaseList } from './EdgeCaseList';
import layoutStyles from './FeaturePageLayout.module.css';
import { VersionBanner } from './VersionBanner';
import { StyledSelect } from './StyledSelect';

export interface FeaturePageLayoutProps {
  slug: string;
  version?: string;
  children: React.ReactNode;
}

export const FeaturePageLayout: React.FC<FeaturePageLayoutProps> = ({
  slug,
  version,
  children,
}) => {
  const router = useRouter();
  const [copiedImport, setCopiedImport] = useState(false);
  const { version: contextVersion, setVersion } = useDocsVersion();
  const activeVersion = version ?? contextVersion;

  const bundle = getVersionBundle(activeVersion);
  const basePath = getDocsBasePath(bundle.meta.version);
  const features = bundle.features;
  const feature = getFeatureForVersion(bundle.meta.version, slug);
  const firstAvailableFeature = features[0];

  const idx = features.findIndex((f) => f.slug === slug);
  const prevFeature = idx > 0 ? features[idx - 1] : undefined;
  const nextFeature = idx >= 0 && idx < features.length - 1 ? features[idx + 1] : undefined;

  const handleCopyImport = () => {
    navigator.clipboard.writeText(`import { NestedComments } from 'dot-react-comment-lib';`);
    setCopiedImport(true);
    setTimeout(() => setCopiedImport(false), 1800);
  };

  return (
    <div className={layoutStyles.pageWrap}>
      <div className={layoutStyles.layoutGrid}>
        {/* Left Sticky Docs Sidebar */}
        <aside className={layoutStyles.sidebar}>
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-3 px-2">
            <span>All Features ({features.length})</span>
            <span className="font-mono text-[10px] text-[var(--accent)]">
              {bundle.meta.shortLabel}
            </span>
          </div>
          <div className="space-y-4">
            {bundle.featureCategories.map((category) => {
              const items = features.filter((f) => f.category === category);
              return (
                <div key={category}>
                  <div className="text-[11px] font-semibold text-[var(--text-secondary)] px-2 mb-1 flex items-center gap-1.5">
                    <span>{CATEGORY_EMOJI[category]}</span>
                    <span>{category}</span>
                  </div>
                  <div className="space-y-0.5">
                    {items.map((item) => {
                      const active = item.slug === slug;
                      return (
                        <Link
                          key={item.slug}
                          href={`${basePath}/features/${item.slug}`}
                          className={`block px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors no-underline ${
                            active
                              ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                          }`}
                        >
                          {item.title}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Main Content */}
        <div className={layoutStyles.mainCol}>
          <VersionBanner version={bundle.meta.version} latestHref={`/features/${slug}`} />

          {/* Mobile Feature Switcher */}
          <div className={layoutStyles.mobileFeatureSwitcher}>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
              Jump to Feature ({features.length}) · {bundle.meta.shortLabel}
            </label>
            <StyledSelect
              ariaLabel="Jump to feature documentation"
              value={slug}
              onChange={(val) => router.push(`${basePath}/features/${val}`)}
              options={features.map((item) => ({
                value: item.slug,
                label: item.title,
                badge: item.category,
              }))}
            />
          </div>

          {/* Breadcrumb & Header */}
          {!feature ? (
            <div className={layoutStyles.headerCard}>
              <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent)] mb-3">
                Not available in {bundle.meta.shortLabel}
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight mb-2">
                This feature was added in v3.0.0
              </h1>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-2xl mb-5">
                <code className="font-mono text-xs">{slug}</code> is not included in{' '}
                <strong>{bundle.meta.shortLabel}</strong> ({features.length} features available in
                this version). Switch to the latest v3 release to view and test this module, or
                pick an available feature from the sidebar.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setVersion(LATEST_VERSION)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--accent)] text-white hover:opacity-90 cursor-pointer transition-opacity"
                >
                  Switch to v{LATEST_VERSION} (Latest)
                </button>
                {firstAvailableFeature && (
                  <Link
                    href={`${basePath}/features/${firstAvailableFeature.slug}`}
                    className="px-4 py-2 rounded-xl text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] transition-colors no-underline text-inherit"
                  >
                    View {firstAvailableFeature.title} →
                  </Link>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className={layoutStyles.headerCard}>
            <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] mb-3">
              <Link href="/" className="hover:text-[var(--text-primary)]">
                Directory
              </Link>
              <span>/</span>
              <span>{feature.category}</span>
              <span>/</span>
              <span className="font-semibold text-[var(--text-primary)]">{feature.title}</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">
                    {CATEGORY_EMOJI[feature.category]} {feature.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[var(--emerald-soft)] text-[var(--emerald)]">
                    {feature.level}
                  </span>
                  {feature.badge && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                      {feature.badge}
                    </span>
                  )}
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
                  {feature.title}
                </h1>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                  {feature.summary}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyImport}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-subtle)] hover:border-[var(--accent)] cursor-pointer transition-colors"
                >
                  {copiedImport ? '✓ Copied Import' : 'Copy Import'}
                </button>
                <Link
                  href={`${basePath}/playground`}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent)] text-white hover:opacity-90 no-underline"
                >
                  Playground
                </Link>
              </div>
            </div>
          </div>

          {/* 1. Use-Cases & Key Props */}
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-4">
            <div className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <h2 className="text-base font-bold mb-3">Why &amp; When to Use</h2>
              <ul className="space-y-2 m-0 p-0 list-none">
                {feature.useCases.map((uc, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                    <span className="text-[var(--accent)] font-bold mt-0.5">•</span>
                    <span>{uc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <h2 className="text-base font-bold mb-2">Main Props</h2>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {feature.propsUsed.map((prop) => (
                  <code
                    key={prop}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-[var(--accent-soft)] text-[var(--accent)]"
                  >
                    {prop}
                  </code>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Live Interactive Studio */}
          <section>
            <h2 className="text-base font-bold mb-3">Try It Live</h2>
            <div className={layoutStyles.studioBox}>
              {children}
            </div>
          </section>

          {/* 3. Copy-Paste Code */}
          <section>
            <h2 className="text-base font-bold mb-3">Copy-Paste Example</h2>
            <CodeBlock code={feature.defaultCode} title={`${feature.slug}.tsx`} />
          </section>

          {/* 4. Good to Know */}
          <section>
            <h2 className="text-base font-bold mb-3">Good to Know</h2>
            <EdgeCaseList edgeCases={feature.edgeCases} />
          </section>

          {/* Prev / Next Navigation */}
          <div className="pt-6 border-t border-[var(--border-subtle)] flex items-center justify-between gap-4 flex-wrap">
            {prevFeature ? (
              <Link
                href={`${basePath}/features/${prevFeature.slug}`}
                className="px-4 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] text-sm font-semibold no-underline text-inherit"
              >
                ← {prevFeature.title}
              </Link>
            ) : (
              <Link
                href="/"
                className="px-4 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] text-sm font-semibold no-underline text-inherit"
              >
                ← All Features
              </Link>
            )}

            {nextFeature && (
              <Link
                href={`${basePath}/features/${nextFeature.slug}`}
                className="px-4 py-2 rounded-xl bg-[var(--accent)] text-white hover:opacity-90 text-sm font-semibold no-underline"
              >
                Next: {nextFeature.title} →
              </Link>
            )}
          </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
