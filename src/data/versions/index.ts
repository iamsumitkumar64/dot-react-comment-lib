import { FEATURE_CATEGORIES, FEATURES, type FeatureDefinition } from '../features';
import { REFERENCE_GROUPS, REFERENCE_PRESETS } from '../referencePresets';
import type { VersionedDocsBundle, VersionMeta } from './types';

export type { PlaygroundCapabilities, VersionedDocsBundle, VersionMeta } from './types';

export const LATEST_VERSION = '3.0.0';

const V3_0_0_BUNDLE: VersionedDocsBundle = {
  meta: {
    version: '3.0.0',
    label: 'v3.0.0 (Latest)',
    shortLabel: 'v3.0.0',
    isLatest: true,
    status: 'latest',
    summary: 'Zero-dependency CSS Modules architecture with vertical-slice core & responsive UI.',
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

const V2_0_0_BUNDLE: VersionedDocsBundle = {
  ...V3_0_0_BUNDLE,
  meta: {
    version: '2.0.0',
    label: 'v2.0.0 (Deprecated)',
    shortLabel: 'v2.0.0',
    isLatest: false,
    status: 'deprecated',
    summary: 'Deprecated v2 release. Upgrade to v3.0.0 for zero-dependency CSS Modules & responsive fixes.',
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
    summary: 'Deprecated v1 legacy release. Upgrade to v3.0.0.',
  },
  playground: {
    ...V3_0_0_BUNDLE.playground,
    supportsMentions: false,
    supportsBasicFormatting: false,
    supportsSearchControl: false,
    supportsFrameworkSwitcher: false,
  },
};

export const VERSION_BUNDLES: Record<string, VersionedDocsBundle> = {
  '3.0.0': V3_0_0_BUNDLE,
  '2.0.0': V2_0_0_BUNDLE,
  '1.0.0': V1_0_0_BUNDLE,
};

export const SUPPORTED_VERSIONS: VersionMeta[] = [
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
