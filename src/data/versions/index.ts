import { FEATURE_CATEGORIES, FEATURES, type FeatureCategory, type FeatureDefinition } from '../features';
import { REFERENCE_GROUPS, REFERENCE_PRESETS } from '../referencePresets';
import type { VersionedDocsBundle, VersionMeta } from './types';

export type { PlaygroundCapabilities, VersionedDocsBundle, VersionMeta } from './types';

export const LATEST_VERSION = '3.0.2';

function pickFeatures(slugs: readonly string[]): {
  features: FeatureDefinition[];
  featureCategories: FeatureCategory[];
} {
  const slugSet = new Set(slugs);
  const features = FEATURES.filter((f) => slugSet.has(f.slug));
  const activeCategories = new Set(features.map((f) => f.category));
  const featureCategories = FEATURE_CATEGORIES.filter((cat) => activeCategories.has(cat));
  return { features, featureCategories };
}

const V2_0_0_FEATURES = pickFeatures([
  'schema-adapters',
  'threading-nesting',
  'mentions-autocomplete',
  'linkify-formatting',
  'reactions-emoji-picker',
  'permissions-rbac',
  'soft-delete-moderation',
  'search-deep-linking',
  'optimistic-tree-hook',
  'custom-styles-renderers',
]);

const V1_0_0_FEATURES = pickFeatures([
  'threading-nesting',
  'reactions-emoji-picker',
  'permissions-rbac',
  'optimistic-tree-hook',
]);

const V3_0_2_BUNDLE: VersionedDocsBundle = {
  meta: {
    version: '3.0.2',
    label: 'v3.0.2 (Latest)',
    shortLabel: 'v3.0.2',
    isLatest: true,
    status: 'latest',
    summary: 'Updated README & showcase download stats (total, weekly, monthly, yearly), documentation, and schema-adapters fallback.',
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
    supportsFrameworkSwitcher: true,
    schemaPresets: ['default', 'chat', 'typeorm', 'prisma', 'supabase', 'snake-case'],
    defaultSchema: 'default',
    installCommand: 'npm install dot-react-comment-lib@latest',
  },
};

const V3_0_1_BUNDLE: VersionedDocsBundle = {
  ...V3_0_2_BUNDLE,
  meta: {
    version: '3.0.1',
    label: 'v3.0.1',
    shortLabel: 'v3.0.1',
    isLatest: false,
    status: 'latest',
    summary: 'v3.0.x release with zero-dependency CSS Modules, --drc-* tokens, and responsive UI.',
  },
};

const V3_0_0_BUNDLE: VersionedDocsBundle = {
  ...V3_0_2_BUNDLE,
  meta: {
    version: '3.0.0',
    label: 'v3.0.0',
    shortLabel: 'v3.0.0',
    isLatest: false,
    status: 'latest',
    summary: 'Zero-dependency CSS Modules architecture with vertical-slice core & responsive UI.',
  },
};

const V2_0_0_BUNDLE: VersionedDocsBundle = {
  ...V3_0_0_BUNDLE,
  meta: {
    version: '2.0.0',
    label: 'v2.0.0 (Deprecated)',
    shortLabel: 'v2.0.0',
    isLatest: false,
    status: 'deprecated',
    summary: 'Deprecated v2 release. Upgrade to v3.0.2 for zero-dependency CSS Modules & responsive fixes.',
  },
  features: V2_0_0_FEATURES.features,
  featureCategories: V2_0_0_FEATURES.featureCategories,
  playground: {
    ...V3_0_0_BUNDLE.playground,
    supportsFrameworkSwitcher: false,
  },
};

const V1_0_0_BUNDLE: VersionedDocsBundle = {
  ...V3_0_0_BUNDLE,
  meta: {
    version: '1.0.0',
    label: 'v1.0.0 (Deprecated)',
    shortLabel: 'v1.0.0',
    isLatest: false,
    status: 'deprecated',
    summary: 'Deprecated v1 legacy release. Upgrade to v3.0.2.',
  },
  features: V1_0_0_FEATURES.features,
  featureCategories: V1_0_0_FEATURES.featureCategories,
  playground: {
    ...V3_0_0_BUNDLE.playground,
    supportsMentions: false,
    supportsBasicFormatting: false,
    supportsSearchControl: false,
    supportsFrameworkSwitcher: false,
  },
};

export const VERSION_BUNDLES: Record<string, VersionedDocsBundle> = {
  '3.0.2': V3_0_2_BUNDLE,
  '3.0.1': V3_0_1_BUNDLE,
  '3.0.0': V3_0_0_BUNDLE,
  '2.0.0': V2_0_0_BUNDLE,
  '1.0.0': V1_0_0_BUNDLE,
};

export const SUPPORTED_VERSIONS: VersionMeta[] = [
  V3_0_2_BUNDLE.meta,
  V3_0_1_BUNDLE.meta,
  V3_0_0_BUNDLE.meta,
  V2_0_0_BUNDLE.meta,
  V1_0_0_BUNDLE.meta,
];

export function isSupportedVersion(version: string): boolean {
  return Object.prototype.hasOwnProperty.call(VERSION_BUNDLES, version);
}

export function getVersionBundle(version?: string): VersionedDocsBundle {
  if (version && isSupportedVersion(version)) {
    return VERSION_BUNDLES[version];
  }
  return VERSION_BUNDLES[LATEST_VERSION];
}

export function getDocsBasePath(_version?: string): string {
  return '';
}

export function getFeatureForVersion(
  version: string | undefined,
  slug: string
): FeatureDefinition | undefined {
  const bundle = getVersionBundle(version);
  return bundle.features.find((f) => f.slug === slug);
}
