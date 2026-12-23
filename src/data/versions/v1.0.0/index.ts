import { REFERENCE_GROUPS, REFERENCE_PRESETS } from '../../referencePresets';
import type { VersionedDocsBundle } from '../types';
import { V1_0_0_FEATURE_CATEGORIES, V1_0_0_FEATURES } from './features';

export const V1_0_0_BUNDLE: VersionedDocsBundle = {
  meta: {
    version: '1.0.0',
    label: 'v1.0.0 (Legacy)',
    shortLabel: 'v1.0.0',
    isLatest: false,
    releasedAt: '2025-01',
    status: 'legacy',
    summary:
      'Initial v1.0.x release with room-chat schema adapter, nested threading, lazy emoji reactions, RBAC permissions, soft-delete moderation, and slot customization.',
    runtimeNote:
      'Live interactive previews run on the workspace v1.0.2 runtime (100% backward-compatible with v1.0.x). Code snippets, props, and feature availability below are scoped strictly to v1.0.0.',
  },
  features: V1_0_0_FEATURES,
  featureCategories: V1_0_0_FEATURE_CATEGORIES,
  references: REFERENCE_PRESETS,
  referenceGroups: REFERENCE_GROUPS,
  playground: {
    supportsMentions: false,
    supportsBasicFormatting: false,
    supportsSearchControl: false,
    supportsLinkifyUrls: false,
    supportsPin: true,
    schemaPresets: ['default', 'room-chat'],
    defaultSchema: 'room-chat',
    installCommand: 'npm install dot-react-comment-lib@1.0.0',
  },
};
