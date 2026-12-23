import { REFERENCE_GROUPS, REFERENCE_PRESETS } from '../../referencePresets';
import type { VersionedDocsBundle } from '../types';
import { V2_0_0_FEATURES, V2_0_0_FEATURE_CATEGORIES } from './features';

export const V2_0_0_BUNDLE: VersionedDocsBundle = {
  meta: {
    version: '2.0.0',
    label: 'v2.0.0 (Latest)',
    shortLabel: 'v2.0.0',
    isLatest: true,
    status: 'latest',
    summary:
      'Works with any UI framework (zero required MUI), built-in CSS-variable default UI, and official adapters for MUI, HeroUI, Ant Design, and Headless.',
  },
  features: V2_0_0_FEATURES,
  featureCategories: V2_0_0_FEATURE_CATEGORIES,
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
