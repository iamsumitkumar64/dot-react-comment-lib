'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  FEATURE_CATEGORIES,
  FEATURES,
  FeatureCategory,
  FeatureDefinition,
  INTEGRATION_LEVELS,
  IntegrationLevel,
} from '../../data/features';
import { REFERENCE_PRESETS } from '../../data/referencePresets';
import { LATEST_VERSION } from '../../data/versions';
import { FeatureCard } from './FeatureCard';
import { StyledSelect } from './StyledSelect';
import { CodeBlock } from './CodeBlock';
import { NestedComments, useCommentTree } from '../../lib';
import {
  DEMO_MENTION_USERS,
  DEMO_USERS,
  STANDARD_DEMO_COMMENTS,
} from './demos/sampleData';

const HERO_PREVIEW_CODE = `import { NestedComments, useCommentTree } from 'dot-react-comment-lib';

const currentUser = {
  id: 'u1',
  name: 'Aarav Sharma',
  role: 'Admin',
  avatar: 'https://i.pravatar.cc/150?img=11',
};

const mentionUsers = [
  { id: 'u1', name: 'Aarav Sharma', handle: 'aarav', avatar: 'https://i.pravatar.cc/150?img=11' },
  { id: 'u2', name: 'Priya Patel', handle: 'priya', avatar: 'https://i.pravatar.cc/150?img=5' },
  { id: 'u3', name: 'Rohan Verma', handle: 'rohan', avatar: 'https://i.pravatar.cc/150?img=3' },
];

const initialComments = [
  {
    id: '101',
    parentId: null,
    content: 'Check **schema presets** and @priya mentions! https://dot-react-comment-lib.vercel.app',
    createdAt: '2025-02-14T10:30:00.000Z',
    author: currentUser,
    isPinned: true,
    reactions: [{ emoji: '👍', count: 4, userIds: ['u2', 'u3'] }],
  },
];

export function CommentsSection() {
  const { comments, addComment, reactToComment } = useCommentTree({
    initialData: initialComments,
    currentUser,
  });

  return (
    <NestedComments
      comments={comments}
      currentUser={currentUser}
      mentionUsers={mentionUsers}
      config={{
        enableMentions: true,
        enableBasicFormatting: true,
        linkifyUrls: true,
        showSortControl: false,
      }}
      onSubmitComment={({ content, parentId }) => addComment(content, parentId)}
      onReactComment={({ id, emoji }) => reactToComment(id, emoji)}
    />
  );
}`;

export interface NpmDownloadStats {
  total: number | null;
  weekly: number | null;
  monthly: number | null;
  yearly: number | null;
}

export interface HomeDirectoryClientProps {
  features?: FeatureDefinition[];
  npmStats?: NpmDownloadStats;
}

export const HomeDirectoryClient: React.FC<HomeDirectoryClientProps> = ({
  features = FEATURES,
  npmStats,
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [heroView, setHeroView] = useState<'preview' | 'code'>('preview');

  const selectedCategory = (searchParams.get('category') as FeatureCategory | 'All') || 'All';
  const selectedLevel = (searchParams.get('level') as IntegrationLevel | 'All') || 'All';
  const onlyNew = searchParams.get('tag') === 'new';
  const query = searchParams.get('q') || '';

  const { comments, addComment, reactToComment } = useCommentTree({
    initialData: STANDARD_DEMO_COMMENTS.slice(0, 2),
    currentUser: DEMO_USERS.admin,
  });

  const updateParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([k, v]) => {
      if (!v || v === 'All') {
        params.delete(k);
      } else {
        params.set(k, v);
      }
    });
    const qs = params.toString();
    router.replace(qs ? `/?${qs}` : '/', { scroll: false });
  };

  const filteredFeatures = useMemo(() => {
    const q = query.trim().toLowerCase();
    return features.filter((f) => {
      if (selectedCategory !== 'All' && f.category !== selectedCategory) return false;
      if (selectedLevel !== 'All' && f.level !== selectedLevel) return false;
      if (onlyNew && f.badge !== 'New in v3') return false;
      if (q) {
        const hay = `${f.title} ${f.summary} ${f.category} ${f.propsUsed.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [features, selectedCategory, selectedLevel, onlyNew, query]);

  const handleCopyInstall = () => {
    navigator.clipboard.writeText('npm install dot-react-comment-lib');
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 1800);
  };

  const hasActiveFilters =
    selectedCategory !== 'All' || selectedLevel !== 'All' || onlyNew || query.trim() !== '';

  return (
    <div>
      {/* Hero Section with Radial Spotlight + Above-the-Fold Live Preview */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(ellipse 70% 50% at 50% -10%, var(--accent-soft), transparent)',
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-10 items-center min-w-0">
            {/* Left Copy & CTAs */}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-xs font-semibold text-[var(--accent)]">
                  <span>⚡ v{LATEST_VERSION}</span>
                  <span className="text-[var(--text-secondary)]">· React 18/19 · Zero UI Deps</span>
                </div>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full border border-neutral-400/30 bg-neutral-500/10 text-[11px] font-medium text-neutral-400 dark:text-neutral-500 line-through decoration-neutral-400/60">
                  v2.0.0
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full border border-neutral-400/30 bg-neutral-500/10 text-[11px] font-medium text-neutral-400 dark:text-neutral-500 line-through decoration-neutral-400/60">
                  v1.0.0
                </span>
                {npmStats &&
                  (npmStats.total !== null ||
                    npmStats.weekly !== null ||
                    npmStats.monthly !== null ||
                    npmStats.yearly !== null) && (
                    <a
                      href="https://www.npmjs.com/package/dot-react-comment-lib"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-wrap items-center gap-1.5 px-3 py-1 rounded-full border border-[var(--accent-border)] bg-[var(--emerald-soft)] text-xs font-semibold text-[var(--accent)] hover:opacity-90 transition-opacity no-underline"
                    >
                      <span className="w-2 h-2 rounded-full bg-[var(--emerald)] animate-pulse" aria-hidden="true" />
                      <span>
                        {[
                          npmStats.total !== null ? `${npmStats.total.toLocaleString()} total` : null,
                          npmStats.weekly !== null ? `${npmStats.weekly.toLocaleString()}/wk` : null,
                          npmStats.monthly !== null ? `${npmStats.monthly.toLocaleString()}/mo` : null,
                          npmStats.yearly !== null ? `${npmStats.yearly.toLocaleString()}/yr` : null,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </span>
                    </a>
                  )}
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] mb-4">
                Threaded Comments,{' '}
                <span className="text-[var(--accent)]">Built for Any Schema.</span>
              </h1>
              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mb-6 max-w-xl">
                Drop-in nested comments for Tailwind, CSS Modules, or plain React — with zero UI
                dependencies, TypeORM, Prisma &amp; Supabase presets,{' '}
                <code className="font-mono text-sm">@mentions</code>, emoji reactions, and full slot
                customization.
              </p>

              {/* Install Pill + CTAs */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="flex items-center gap-2 pl-3 pr-2 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] max-w-full min-w-0">
                  <code className="font-mono text-xs sm:text-sm font-semibold truncate">
                    npm install dot-react-comment-lib
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyInstall}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)] cursor-pointer transition-colors"
                  >
                    {copiedInstall ? '✓ Copied' : 'Copy'}
                  </button>
                </div>

                <Link
                  href="/references"
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-[var(--accent)] text-white hover:opacity-90 transition-opacity no-underline"
                >
                  {REFERENCE_PRESETS.length} Theme References →
                </Link>
                <Link
                  href="/playground"
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] transition-colors no-underline text-inherit"
                >
                  Playground
                </Link>
              </div>

              <div className="flex flex-wrap gap-6 text-xs font-medium text-[var(--text-secondary)]">
                <span>✓ {features.length} Interactive Feature Docs</span>
                <span>✓ 4 Built-in DB Presets + Entity Code</span>
                <span>✓ ~42 KB ESM · Live Code for Every Prop</span>
              </div>
            </div>

            {/* Right Above-the-Fold Live Interactive Preview + Code Toggle */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 sm:p-4 shadow-[var(--shadow-card)] min-w-0">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--border-subtle)] gap-2">
                <span className="text-xs font-mono font-semibold text-[var(--text-secondary)]">
                  {heroView === 'preview' ? 'LIVE PREVIEW · <NestedComments />' : 'EXACT CODE · <NestedComments />'}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setHeroView('preview')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      heroView === 'preview'
                        ? 'bg-[var(--accent)] text-white'
                        : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    Live
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroView('code')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      heroView === 'code'
                        ? 'bg-[var(--accent)] text-white'
                        : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    Code
                  </button>
                </div>
              </div>
              {heroView === 'preview' ? (
                <NestedComments
                  comments={comments}
                  currentUser={DEMO_USERS.admin}
                  mentionUsers={DEMO_MENTION_USERS}
                  config={{
                    enableMentions: true,
                    enableBasicFormatting: true,
                    linkifyUrls: true,
                    showSortControl: false,
                  }}
                  onSubmitComment={({ content, parentId }) => {
                    addComment(content, parentId);
                  }}
                  onReactComment={({ id, emoji }) => {
                    reactToComment(id, emoji);
                  }}
                />
              ) : (
                <CodeBlock
                  code={HERO_PREVIEW_CODE}
                  title="HeroQuickStart.tsx (with data & params)"
                  maxHeightClassName="max-h-[430px] overflow-y-auto"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Directory Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">Feature Directory</h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Every module has a dedicated route with use-cases, live studio, exact preference code, and edge cases.
            </p>
          </div>
          <div className="text-xs font-semibold text-[var(--text-secondary)]">
            Showing {filteredFeatures.length} of {features.length} features
          </div>
        </div>

        {/* Search & Filters Bar */}
        <div className="p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] mb-6 space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id="feature-search"
              name="featureSearch"
              type="text"
              value={query}
              onChange={(e) => updateParams({ q: e.target.value || null })}
              placeholder="Search features, props, or DB presets (e.g. mentions, typeorm, maxDepth)..."
              className="flex-1 px-3.5 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
            />
            <StyledSelect
              ariaLabel="Filter by integration level"
              value={selectedLevel}
              onChange={(val) => updateParams({ level: val })}
              className="sm:w-44"
              align="right"
              options={[
                { value: 'All', label: 'All Levels' },
                ...INTEGRATION_LEVELS.map((lvl) => ({ value: lvl, label: lvl })),
              ]}
            />
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => router.replace('/', { scroll: false })}
                className="px-4 py-2 rounded-xl text-sm font-semibold border border-[var(--border-subtle)] hover:border-[var(--accent)] cursor-pointer bg-[var(--bg-subtle)]"
              >
                Reset
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => router.replace('/', { scroll: false })}
              className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                !hasActiveFilters
                  ? 'bg-[var(--accent)] text-white'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              All ({features.length})
            </button>
            <button
              type="button"
              onClick={() => updateParams({ tag: onlyNew ? null : 'new' })}
              className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                onlyNew
                  ? 'bg-[var(--emerald)] text-white'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              New in v3 (4)
            </button>
            {FEATURE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => updateParams({ category: active ? null : cat })}
                  className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                    active
                      ? 'bg-[var(--accent)] text-white'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Feature Grid */}
        {filteredFeatures.length === 0 ? (
          <div className="p-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-center">
            <h3 className="text-lg font-bold mb-1">No matching features found</h3>
            <p className="text-sm text-[var(--text-secondary)] mb-4">
              Try clearing your search or selecting a different category.
            </p>
            <button
              type="button"
              onClick={() => router.replace('/', { scroll: false })}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--accent)] text-white cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredFeatures.map((feature) => (
              <FeatureCard key={feature.slug} feature={feature} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
