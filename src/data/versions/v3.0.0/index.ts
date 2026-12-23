import { REFERENCE_GROUPS, REFERENCE_PRESETS } from '../../referencePresets';
import type { VersionedDocsBundle } from '../types';
import { V3_0_0_FEATURES, V3_0_0_FEATURE_CATEGORIES } from './features';

export const V3_0_0_BUNDLE: VersionedDocsBundle = {
  meta: {
    version: '3.0.0',
    label: 'v3.0.0 (Latest)',
    shortLabel: 'v3.0.0',
    isLatest: true,
    releasedAt: '2026-12',
    status: 'latest',
    summary:
      'Works with any UI framework (zero required MUI), built-in CSS-variable default UI, and official adapters for MUI, HeroUI, Ant Design, and Headless.',
  },
  features: V3_0_0_FEATURES,
  featureCategories: V3_0_0_FEATURE_CATEGORIES,
  references: REFERENCE_PRESETS,
  referenceGroups: REFERENCE_GROUPS,
  playground: {
    supportsMentions: true,
    supportsBasicFormatting: true,
    supportsSearchControl: true,
    supportsLinkifyUrls: true,
    supportsPin: true,
    supportsFrameworkSwitcher: true,
    schemaPresets: ['default', 'typeorm', 'prisma', 'supabase', 'snake-case'],
    defaultSchema: 'typeorm',
    installCommand: 'npm install dot-react-comment-lib',
  },
};
