'use client';

import React from 'react';
import { ReferencesGalleryClient } from '../../components/showcase/ReferencesGalleryClient';
import { REFERENCE_GROUPS, REFERENCE_PRESETS } from '../../data/referencePresets';
import { V3_CONFIG } from '../config';

export const V3ReferencesGallery: React.FC = () => (
  <div>
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6">
      <div className="px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs text-[var(--text-secondary)]">
        <strong className="text-[var(--text-primary)]">Tip:</strong> In v3.0.0 you can style any
        theme using CSS variables (<code className="font-mono">--drc-accent</code>,{' '}
        <code className="font-mono">--drc-bg</code>), Tailwind <code className="font-mono">classes</code>,
        or <code className="font-mono">dot-react-comment-lib/mui</code> for MUI themes.
      </div>
    </div>
    <ReferencesGalleryClient
      presets={REFERENCE_PRESETS}
      groups={REFERENCE_GROUPS}
      version={V3_CONFIG.version}
    />
  </div>
);
