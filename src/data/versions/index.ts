import type { FeatureDefinition } from '../features';
import type { VersionedDocsBundle, VersionMeta } from './types';
import { V1_0_0_BUNDLE } from './v1.0.0';
import { V1_0_2_BUNDLE } from './v1.0.2';
import { V3_0_0_BUNDLE } from './v3.0.0';

export type { PlaygroundCapabilities, VersionedDocsBundle, VersionMeta } from './types';

export const LATEST_VERSION = '3.0.0';

export const VERSION_BUNDLES: Record<string, VersionedDocsBundle> = {
  '3.0.0': V3_0_0_BUNDLE,
  '1.0.2': V1_0_2_BUNDLE,
  '1.0.0': V1_0_0_BUNDLE,
};

export const SUPPORTED_VERSIONS: VersionMeta[] = [
  V3_0_0_BUNDLE.meta,
  V1_0_2_BUNDLE.meta,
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

const VERSION_PATH_MAP: Record<string, string> = {
  '1.0.0': '/v1',
  '1.0.2': '/v2',
  '3.0.0': '/v3',
};

export function getDocsBasePath(version?: string): string {
  if (!version || !isSupportedVersion(version)) {
    return '';
  }
  return VERSION_PATH_MAP[version] ?? '';
}

export function getFeatureForVersion(
  version: string | undefined,
  slug: string
): FeatureDefinition | undefined {
  const bundle = getVersionBundle(version);
  return bundle.features.find((f) => f.slug === slug);
}
