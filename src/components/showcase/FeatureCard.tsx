'use client';

import React from 'react';
import Link from 'next/link';
import { FeatureCategory, FeatureDefinition } from '../../data/features';

export const CATEGORY_EMOJI: Record<FeatureCategory, string> = {
  'Schema & Data': '🗄️',
  'Threading & Layout': '🧵',
  'Composer & Mentions': '💬',
  'Reactions & Actions': '⚡',
  'Search & Pagination': '🔍',
  'Styling & Renderers': '🎨',
};

function renderInlineCode(text: string): React.ReactNode {
  const parts = text.split(/(``[^`]+``|`[^`]+`)/g);
  return parts.map((part, idx) => {
    const isDouble = part.startsWith('``') && part.endsWith('``') && part.length > 4;
    const isSingle = !isDouble && part.startsWith('`') && part.endsWith('`') && part.length > 2;
    if (isDouble || isSingle) {
      const inner = (isDouble ? part.slice(2, -2) : part.slice(1, -1)).trim();
      if (!inner) return null;
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 mx-0.5 rounded-md text-[12px] font-mono bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
        >
          {inner}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const FeatureCard: React.FC<{ feature: FeatureDefinition }> = ({ feature }) => {
  return (
    <Link
      href={`/features/${feature.slug}`}
      className="group flex flex-col justify-between p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] hover:border-[var(--accent)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-150 no-underline text-inherit"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] flex items-center justify-center text-lg">
              {CATEGORY_EMOJI[feature.category]}
            </span>
            <span className="text-xs font-semibold text-[var(--text-secondary)]">
              {feature.category}
            </span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--emerald-soft)] text-[var(--emerald)]">
            {feature.level}
          </span>
        </div>

        <h3 className="text-base font-bold tracking-tight group-hover:text-[var(--accent)] transition-colors mb-1.5">
          {feature.title}
        </h3>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
          {renderInlineCode(feature.summary)}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {feature.propsUsed.slice(0, 3).map((prop) => (
            <code
              key={prop}
              className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
            >
              {prop}
            </code>
          ))}
        </div>
      </div>

      <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
        <span className="text-[var(--text-secondary)] font-medium">
          {feature.useCases.length} use-cases · {feature.edgeCases.length} edge cases
        </span>
        <span className="font-semibold text-[var(--accent)] group-hover:translate-x-0.5 transition-transform">
          Explore →
        </span>
      </div>
    </Link>
  );
};
