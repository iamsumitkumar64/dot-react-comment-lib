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
import { getVersionBundle, LATEST_VERSION, SUPPORTED_VERSIONS, TOTAL_RELEASES } from '../../data/versions';
import { useDocsVersion } from './DocsVersionProvider';
import { VersionBanner } from './VersionBanner';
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
  monthly: number | null;
  total: number | null;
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
  const { version: activeVersion, setVersion } = useDocsVersion();
  const bundle = getVersionBundle(activeVersion);
  const versionFeatures = useMemo(
    () => (activeVersion === LATEST_VERSION ? features : bundle.features),
    [activeVersion, features, bundle.features]
  );
  const versionCategories =
    activeVersion === LATEST_VERSION ? FEATURE_CATEGORIES : bundle.featureCategories;
  const installCommand = bundle.playground.installCommand;
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [heroView, setHeroView] = useState<'preview' | 'code'>('preview');
  const [activeSolution, setActiveSolution] = useState<'saas' | 'docs' | 'forums' | 'internal'>('saas');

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
    return versionFeatures.filter((f) => {
      if (selectedCategory !== 'All' && f.category !== selectedCategory) return false;
      if (selectedLevel !== 'All' && f.level !== selectedLevel) return false;
      if (onlyNew && f.badge !== 'New in Phase 1') return false;
      if (q) {
        const hay = `${f.title} ${f.summary} ${f.category} ${f.propsUsed.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [versionFeatures, selectedCategory, selectedLevel, onlyNew, query]);

  const handleCopyInstall = () => {
    navigator.clipboard.writeText(installCommand);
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
                  <span>⚡ {SUPPORTED_VERSIONS[0].shortLabel}</span>
                  <span className="text-[var(--text-secondary)]">
                    · {TOTAL_RELEASES} Releases · React 18/19 · Zero UI Deps
                  </span>
                </div>
                {SUPPORTED_VERSIONS.slice(1).map((rel) => {
                  const isSelected = activeVersion === rel.version;
                  const isEol = rel.status === 'eol';
                  return (
                    <button
                      key={rel.version}
                      type="button"
                      onClick={() => setVersion(rel.version)}
                      title={`${rel.label} · Published ${rel.publishedAt}`}
                      className={`inline-flex items-center px-2.5 py-1 rounded-full border text-[11px] font-medium cursor-pointer transition-colors ${
                        isSelected
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                          : isEol
                            ? 'border-neutral-400/30 bg-neutral-500/10 text-neutral-400 dark:text-neutral-500 line-through decoration-neutral-400/60 hover:text-[var(--text-primary)]'
                            : 'border-[var(--accent-border)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)]'
                      }`}
                    >
                      {rel.shortLabel}
                    </button>
                  );
                })}
                {npmStats && (npmStats.total !== null || npmStats.monthly !== null) && (
                  <a
                    href="https://www.npmjs.com/package/dot-react-comment-lib"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[var(--accent-border)] bg-[var(--emerald-soft)] text-xs font-semibold text-[var(--accent)] hover:opacity-90 transition-opacity no-underline"
                  >
                    <span className="w-2 h-2 rounded-full bg-[var(--emerald)] animate-pulse" aria-hidden="true" />
                    <span>
                      {npmStats.total !== null ? `${npmStats.total.toLocaleString()} downloads` : ''}
                      {npmStats.total !== null && npmStats.monthly !== null ? ' · ' : ''}
                      {npmStats.monthly !== null ? `${npmStats.monthly.toLocaleString()}/mo` : ''}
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
                    {installCommand}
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
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--accent)] text-white hover:opacity-90 transition-opacity no-underline"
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
                <span>✓ {versionFeatures.length} Features in {bundle.meta.shortLabel}</span>
                <span>✓ {TOTAL_RELEASES} npm Releases</span>
                <span>✓ Zero UI Dependencies · CSS Modules</span>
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

      {/* Ecosystem & Stack Compatibility Strip (uEngage-inspired integrations bar) */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] shrink-0">
            Plug &amp; Play With Any Stack
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: 'React 18 & 19', href: '/playground' },
              { label: 'Next.js App Router', href: '/features/framework-adapters' },
              { label: 'Tailwind CSS', href: '/references' },
              { label: 'TypeORM', href: '/features/schema-adapters' },
              { label: 'Prisma', href: '/features/schema-adapters' },
              { label: 'Supabase', href: '/features/schema-adapters' },
              { label: 'CSS Modules', href: '/features/custom-styles-renderers' },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="px-3 py-1 rounded-full text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors no-underline"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tabbed Solution Showcase ("Built for Every Product") */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-2">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-[var(--shadow-card)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                Solutions
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight mt-0.5">
                Built for Every Product Surface
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Product solution presets">
              {(
                [
                  { id: 'saas', label: 'SaaS Apps' },
                  { id: 'docs', label: 'Developer Docs' },
                  { id: 'forums', label: 'Community Forums' },
                  { id: 'internal', label: 'Internal Tools' },
                ] as const
              ).map((tab) => {
                const active = activeSolution === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSolution(tab.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors border ${
                      active
                        ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                        : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {(() => {
            const SOLUTIONS = {
              saas: {
                title: 'Customer & Workspace Collaboration',
                desc: 'Drop-in @mentions, optimistic reply trees, draft auto-save, and role-based moderation for B2B SaaS dashboards.',
                chips: ['@mentions', 'persistDrafts', 'RBAC permissions', 'TypeORM / Prisma'],
                href: '/features/permissions-rbac',
              },
              docs: {
                title: 'Interactive Documentation Feedback',
                desc: 'Lightweight flat or capped-depth threads with upvotes, safe URL linkification, and zero CSS conflicts.',
                chips: ['voteMode: "upvote"', 'linkifyUrls', 'indentMode: "capped"', 'Zero UI Deps'],
                href: '/features/threading-nesting',
              },
              forums: {
                title: 'High-Volume Community Discussions',
                desc: 'Deep-reply anti-squish protection, lazy reply pagination, emoji picker reactions, and copyable comment permalinks.',
                chips: ['maxVisualDepth', 'initialVisibleReplies', 'enableEmojiPicker', 'getCommentUrl'],
                href: '/features/reactions-emoji-picker',
              },
              internal: {
                title: 'Audit Logs, Reviews & Admin Threads',
                desc: 'Pin critical decisions, soft-delete with placeholders, attach files, and adapt directly to existing SQL/Supabase rows.',
                chips: ['pinComment', 'softDelete', 'enableAttachments', 'Schema Adapters'],
                href: '/features/soft-delete-moderation',
              },
            }[activeSolution];

            return (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-[var(--text-primary)]">{SOLUTIONS.title}</h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl leading-relaxed">
                    {SOLUTIONS.desc}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {SOLUTIONS.chips.map((chip) => (
                      <code
                        key={chip}
                        className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                      >
                        {chip}
                      </code>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={SOLUTIONS.href}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--accent)] text-white hover:opacity-90 transition-opacity no-underline"
                  >
                    Explore Guide →
                  </Link>
                  <Link
                    href="/playground"
                    className="px-4 py-2 rounded-xl text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors no-underline"
                  >
                    Try Live
                  </Link>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* Feature Directory Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <VersionBanner version={bundle.meta.version} />
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Feature Directory · {bundle.meta.shortLabel}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Showing features available in <span className="font-mono font-semibold">{bundle.meta.shortLabel}</span>. Switch versions above to compare releases.
            </p>
          </div>
          <div className="text-xs font-semibold text-[var(--text-secondary)]">
            Showing {filteredFeatures.length} of {versionFeatures.length} features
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
              All ({versionFeatures.length})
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
              New in Phase 1 (4)
            </button>
            {versionCategories.map((cat) => {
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

      {/* Release History Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight">
                Release History ({TOTAL_RELEASES} Releases)
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Every npm release of <code className="font-mono text-xs">dot-react-comment-lib</code>. Click any version to switch docs context.
              </p>
            </div>
            <a
              href="https://www.npmjs.com/package/dot-react-comment-lib?activeTab=versions"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[var(--accent)] hover:underline no-underline shrink-0"
            >
              View on npm →
            </a>
          </div>

          <div className="mb-4 px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--emerald)]">
              <span className="w-2 h-2 rounded-full bg-[var(--emerald)]" aria-hidden="true" />
              v3.0.0, v3.0.1 &amp; future v3+: Active &amp; Supported
            </span>
            <span className="inline-flex items-center gap-1.5 text-neutral-500 dark:text-neutral-400">
              <span className="w-2 h-2 rounded-full bg-neutral-400" aria-hidden="true" />
              v1.x &amp; v2.x: Support Permanently Stopped (EOL — no current or future updates)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {SUPPORTED_VERSIONS.map((rel) => {
              const isSelected = activeVersion === rel.version;
              const badgeText =
                rel.status === 'latest'
                  ? 'Latest'
                  : rel.status === 'supported'
                    ? 'Active v3'
                    : 'Stopped (EOL)';
              const badgeClass =
                rel.status === 'latest'
                  ? 'bg-[var(--emerald-soft)] text-[var(--emerald)]'
                  : rel.status === 'supported'
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'bg-neutral-500/15 text-neutral-500 dark:text-neutral-400';
              return (
                <div
                  key={rel.version}
                  className={`rounded-xl border p-3.5 flex flex-col justify-between gap-2.5 transition-colors ${
                    isSelected
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]/30'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-bold text-[var(--text-primary)]">
                          {rel.shortLabel}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${badgeClass}`}
                        >
                          {badgeText}
                        </span>
                      </div>
                      <span className="text-[11px] text-[var(--text-secondary)]">
                        {rel.publishedAt}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {rel.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-[var(--border-subtle)]/60">
                    <button
                      type="button"
                      onClick={() => setVersion(rel.version)}
                      className={`text-[11px] font-semibold cursor-pointer bg-transparent border-0 p-0 ${
                        isSelected
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--accent)]'
                      }`}
                    >
                      {isSelected ? '✓ Active in Docs' : 'Preview in Docs'}
                    </button>
                    <a
                      href={rel.npmUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] no-underline"
                    >
                      npm ↗
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Conversion CTA Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <div
          className="rounded-2xl border border-[var(--accent-border)] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-[var(--shadow-card)]"
          style={{
            background:
              'linear-gradient(135deg, var(--accent-soft) 0%, var(--bg-surface) 60%, var(--emerald-soft) 100%)',
          }}
        >
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
              Ready in 60 Seconds
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight mt-1">
              Ship nested comments without UI lock-in
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 max-w-xl">
              Install <code className="font-mono text-xs">{installCommand}</code>, connect your existing schema, and customize every slot with CSS tokens.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopyInstall}
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono font-semibold border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer transition-colors"
            >
              {copiedInstall ? '✓ Copied Install' : installCommand}
            </button>
            <Link
              href="/playground"
              className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[var(--accent)] text-white hover:opacity-90 transition-opacity no-underline"
            >
              Launch Playground →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
