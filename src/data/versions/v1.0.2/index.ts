import { FEATURE_CATEGORIES, FEATURES } from '../../../v2/data/features';
import { REFERENCE_GROUPS, REFERENCE_PRESETS } from '../../referencePresets';
import type { VersionedDocsBundle } from '../types';

export const V1_0_2_BUNDLE: VersionedDocsBundle = {
  meta: {
    version: '1.0.2',
    label: 'v1.0.2',
    shortLabel: 'v1.0.2',
    isLatest: false,
    releasedAt: '2025-02',
    status: 'legacy',
    summary:
      'DB schema presets (typeorm, prisma, supabase, snake-case), @mentions, linkify & inline formatting, search & deep-linking, pagination, and optimistic useCommentTree.',
  },
  features: FEATURES,
  featureCategories: FEATURE_CATEGORIES,
  references: REFERENCE_PRESETS,
  referenceGroups: REFERENCE_GROUPS,
  playground: {
    supportsMentions: true,
    supportsBasicFormatting: true,
    supportsSearchControl: true,
    supportsLinkifyUrls: true,
    supportsPin: true,
    schemaPresets: ['default', 'typeorm', 'prisma', 'supabase', 'snake-case'],
    defaultSchema: 'typeorm',
    installCommand: 'npm install dot-react-comment-lib@1.0.2',
  },
};
