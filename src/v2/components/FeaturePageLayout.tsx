'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CATEGORY_EMOJI } from '../../components/showcase/FeatureCard';
import { CodeBlock } from '../../components/showcase/CodeBlock';
import { EdgeCaseList } from '../../components/showcase/EdgeCaseList';
import { DemoMuiTheme } from '../../components/showcase/SiteThemeProvider';
import { VersionBanner } from '../../components/showcase/VersionBanner';
import { StyledSelect } from '../../components/showcase/StyledSelect';
import { V2_CONFIG } from '../config';
import { V2_0_0_FEATURE_CATEGORIES, V2_0_0_FEATURES } from '../data/features';

export const V2FeaturePageLayout: React.FC<{ slug: string; children: React.ReactNode }> = ({
  slug,
  children,
}) => {
  const router = useRouter();
  const [copiedImport, setCopiedImport] = useState(false);

  const features = V2_0_0_FEATURES;
  const feature = features.find((f) => f.slug === slug);
  if (!feature) return null;

  const idx = features.findIndex((f) => f.slug === slug);
  const prevFeature = idx > 0 ? features[idx - 1] : undefined;
  const nextFeature = idx < features.length - 1 ? features[idx + 1] : undefined;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 items-start">
        <aside className="hidden lg:block sticky top-24 p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] max-h-[calc(100vh-7rem)] overflow-y-auto">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-3 px-2">
            <span>All Features ({features.length})</span>
            <span className="font-mono text-[10px] text-[var(--accent)]">{V2_CONFIG.shortLabel}</span>
          </div>
          <div className="space-y-4">
            {V2_0_0_FEATURE_CATEGORIES.map((category) => {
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
                          href={`${V2_CONFIG.basePath}/features/${item.slug}`}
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

        <div className="min-w-0 space-y-8">
          <VersionBanner version={V2_CONFIG.version} latestHref="/features/schema-adapters" />

          <div className="lg:hidden">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
              Jump to Feature ({features.length}) · {V2_CONFIG.shortLabel}
            </label>
            <StyledSelect
              ariaLabel="Jump to feature documentation"
              value={slug}
              onChange={(val) => router.push(`${V2_CONFIG.basePath}/features/${val}`)}
              options={features.map((item) => ({
                value: item.slug,
                label: item.title,
                badge: item.category,
              }))}
            />
          </div>

          <div className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] mb-3">
              <Link href="/" className="hover:text-[var(--text-primary)]">Directory</Link>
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
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">{feature.title}</h1>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                  {feature.summary}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(`import { NestedComments } from 'dot-react-comment-lib';`);
                    setCopiedImport(true);
                    setTimeout(() => setCopiedImport(false), 1800);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-subtle)] hover:border-[var(--accent)] cursor-pointer transition-colors"
                >
                  {copiedImport ? '✓ Copied Import' : 'Copy Import'}
                </button>
                <Link
                  href={`${V2_CONFIG.basePath}/playground`}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent)] text-white hover:opacity-90 no-underline"
                >
                  Playground
                </Link>
              </div>
            </div>
          </div>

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
                  <code key={prop} className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">
                    {prop}
                  </code>
                ))}
              </div>
            </div>
          </div>

          <section>
            <h2 className="text-base font-bold mb-3">Try It Live</h2>
            <div className="p-4 sm:p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
              <DemoMuiTheme>{children}</DemoMuiTheme>
            </div>
          </section>

          <section>
            <h2 className="text-base font-bold mb-3">Copy-Paste Example</h2>
            <CodeBlock code={feature.defaultCode} title={`${feature.slug}.tsx`} />
          </section>

          <section>
            <h2 className="text-base font-bold mb-3">Good to Know</h2>
            <EdgeCaseList edgeCases={feature.edgeCases} />
          </section>

          <div className="pt-6 border-t border-[var(--border-subtle)] flex items-center justify-between gap-4 flex-wrap">
            {prevFeature ? (
              <Link
                href={`${V2_CONFIG.basePath}/features/${prevFeature.slug}`}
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
                href={`${V2_CONFIG.basePath}/features/${nextFeature.slug}`}
                className="px-4 py-2 rounded-xl bg-[var(--accent)] text-white hover:opacity-90 text-sm font-semibold no-underline"
              >
                Next: {nextFeature.title} →
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
