'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { REFERENCE_GROUPS, REFERENCE_PRESETS, ReferenceGroup } from '../../data/referencePresets';
import { ReferencePresetCard } from '../../components/showcase/ReferencePresetCard';

export default function ReferencesPage() {
  const [selectedGroup, setSelectedGroup] = useState<ReferenceGroup | 'All'>('All');
  const [query, setQuery] = useState('');
  const [enableNesting, setEnableNesting] = useState(true);
  const [enableReactions, setEnableReactions] = useState(true);
  const [forceHideAvatars, setForceHideAvatars] = useState(false);

  const filteredPresets = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REFERENCE_PRESETS.filter((p) => {
      if (selectedGroup !== 'All' && p.group !== selectedGroup) return false;
      if (q) {
        const hay = `${p.name} ${p.group} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedGroup, query]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] mb-3">
          <Link href="/" className="hover:text-[var(--text-primary)]">
            Directory
          </Link>
          <span>/</span>
          <span className="font-semibold text-[var(--text-primary)]">References (16)</span>
        </div>

        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent)] mb-3">
          16 Experimental, Robotic, Professional &amp; Unrealistic Presets
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
          UI Reference &amp; Theme Gallery
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed">
          Every preset below renders the exact same{' '}
          <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--bg-subtle)]">
            &lt;NestedComments /&gt;
          </code>{' '}
          component customized via <code className="font-mono text-xs">styles</code>,{' '}
          <code className="font-mono text-xs">config</code>, <code className="font-mono text-xs">labels</code>, and
          scoped MUI themes. Toggle Live vs. Code on any card to copy the recipe.
        </p>
      </div>

      {/* Filter & Global Overrides Bar */}
      <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] mb-8 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter presets (e.g. robotic, glass, brutalist, terminal)..."
            className="flex-1 px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent)]"
          />

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={enableNesting}
                onChange={(e) => setEnableNesting(e.target.checked)}
                className="accent-[var(--accent)]"
              />
              Nesting
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={enableReactions}
                onChange={(e) => setEnableReactions(e.target.checked)}
                className="accent-[var(--accent)]"
              />
              Reactions
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={forceHideAvatars}
                onChange={(e) => setForceHideAvatars(e.target.checked)}
                className="accent-[var(--accent)]"
              />
              Hide Avatars
            </label>
          </div>
        </div>

        {/* Group Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedGroup('All')}
            className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
              selectedGroup === 'All'
                ? 'bg-[var(--accent)] text-white'
                : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            All ({REFERENCE_PRESETS.length})
          </button>
          {REFERENCE_GROUPS.map((grp) => {
            const count = REFERENCE_PRESETS.filter((p) => p.group === grp).length;
            const active = selectedGroup === grp;
            return (
              <button
                key={grp}
                type="button"
                onClick={() => setSelectedGroup(grp)}
                className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                  active
                    ? 'bg-[var(--accent)] text-white'
                    : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {grp} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Presets Grid */}
      <div className="text-xs font-semibold text-[var(--text-secondary)] mb-4">
        Showing {filteredPresets.length} of {REFERENCE_PRESETS.length} reference themes
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredPresets.map((preset) => (
          <ReferencePresetCard
            key={preset.id}
            preset={preset}
            globalEnableNesting={enableNesting}
            globalEnableReactions={enableReactions}
            globalShowAvatars={forceHideAvatars ? false : null}
          />
        ))}
      </div>
    </div>
  );
}
