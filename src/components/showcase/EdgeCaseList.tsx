'use client';

import React from 'react';
import { FeatureEdgeCase } from '../../data/features';

export const EdgeCaseList: React.FC<{ edgeCases: FeatureEdgeCase[] }> = ({ edgeCases }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {edgeCases.map((item, idx) => (
        <div
          key={idx}
          className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col justify-between gap-3"
        >
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-5 h-5 rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)] flex items-center justify-center text-xs font-bold">
                ✓
              </span>
              <h4 className="text-sm font-bold">{item.scenario}</h4>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {item.behavior}
            </p>
          </div>
          <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between">
            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--emerald-soft)] text-[var(--emerald)]">
              Handled
            </span>
            <code className="px-2 py-0.5 rounded-md text-xs font-mono bg-[var(--bg-subtle)] text-[var(--text-primary)]">
              {item.configOrProp}
            </code>
          </div>
        </div>
      ))}
    </div>
  );
};
