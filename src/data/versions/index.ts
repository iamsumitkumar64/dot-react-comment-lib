import { FEATURE_CATEGORIES, FEATURES, type FeatureCategory, type FeatureDefinition } from '../features';
import { REFERENCE_GROUPS, REFERENCE_PRESETS } from '../referencePresets';
import type { PlaygroundCapabilities, VersionedDocsBundle, VersionMeta } from './types';

export type { PlaygroundCapabilities, VersionedDocsBundle, VersionMeta } from './types';

export const LATEST_VERSION = '3.0.1';

function pickFeatures(
  slugs: readonly string[],
  allowedSubOptions?: Record<string, readonly string[]>
): { features: FeatureDefinition[]; featureCategories: FeatureCategory[] } {
  const slugSet = new Set(slugs);
  const features = FEATURES.filter((f) => slugSet.has(f.slug)).map((f) => {
    if (!f.subOptions || !allowedSubOptions || !allowedSubOptions[f.slug]) {
      return f;
    }
    const allowed = new Set(allowedSubOptions[f.slug]);
    return {
      ...f,
      subOptions: f.subOptions.filter((opt) => allowed.has(opt.id)),
    };
  });
  const activeCategories = new Set(features.map((f) => f.category));
  const featureCategories = FEATURE_CATEGORIES.filter((cat) => activeCategories.has(cat));
  return { features, featureCategories };
}

const V3_0_1_PLAYGROUND: PlaygroundCapabilities = {
  supportsMentions: true,
  supportsBasicFormatting: true,
  supportsSearchControl: true,
  supportsLinkifyUrls: true,
  supportsPin: true,
  supportsFrameworkSwitcher: true,
  supportsVotes: true,
  supportsAttachments: true,
  supportsDrafts: true,
  supportsAntiSquish: true,
  schemaPresets: ['default', 'chat', 'typeorm', 'prisma', 'supabase', 'snake-case'],
  defaultSchema: 'default',
  installCommand: 'npm install dot-react-comment-lib@latest',
};

const V3_0_0_FEATURES = pickFeatures(
  FEATURES.map((f) => f.slug),
  {
    'threading-nesting': ['depth-collapse'],
    'reactions-emoji-picker': ['emoji-reactions'],
    'custom-styles-renderers': ['slot-styles'],
  }
);

const V2_0_0_FEATURES = pickFeatures(
  [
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
  ],
  {
    'threading-nesting': ['depth-collapse'],
    'reactions-emoji-picker': ['emoji-reactions'],
    'custom-styles-renderers': ['slot-styles'],
  }
);

const V1_0_2_FEATURES = pickFeatures(
  [
    'schema-adapters',
    'threading-nesting',
    'reactions-emoji-picker',
    'permissions-rbac',
    'soft-delete-moderation',
    'optimistic-tree-hook',
  ],
  {
    'threading-nesting': ['depth-collapse'],
    'reactions-emoji-picker': ['emoji-reactions'],
  }
);

const V1_0_1_FEATURES = pickFeatures(
  [
    'schema-adapters',
    'threading-nesting',
    'reactions-emoji-picker',
    'permissions-rbac',
    'optimistic-tree-hook',
  ],
  {
    'threading-nesting': ['depth-collapse'],
    'reactions-emoji-picker': ['emoji-reactions'],
  }
);

const V1_0_0_FEATURES = pickFeatures(
  [
    'threading-nesting',
    'reactions-emoji-picker',
    'permissions-rbac',
    'optimistic-tree-hook',
  ],
  {
    'threading-nesting': ['depth-collapse'],
    'reactions-emoji-picker': ['emoji-reactions'],
  }
);

const V3_0_1_BUNDLE: VersionedDocsBundle = {
  meta: {
    version: '3.0.1',
    label: 'v3.0.1 (Latest)',
    shortLabel: 'v3.0.1',
    isLatest: true,
    status: 'latest',
    publishedAt: 'Dec 28, 2026',
    npmUrl: 'https://www.npmjs.com/package/dot-react-comment-lib/v/3.0.1',
    summary: 'Nested feature sub-options UI, anti-squish deep threading (indentMode & maxVisualDepth), draft auto-save, voteMode, attachments, permalinks, and extra renderers.',
  },
  features: FEATURES,
  featureCategories: FEATURE_CATEGORIES,
  references: REFERENCE_PRESETS,
  referenceGroups: REFERENCE_GROUPS,
  playground: V3_0_1_PLAYGROUND,
};

const V3_0_0_BUNDLE: VersionedDocsBundle = {
  meta: {
    version: '3.0.0',
    label: 'v3.0.0 (Active v3)',
    shortLabel: 'v3.0.0',
    isLatest: false,
    status: 'supported',
    publishedAt: 'Dec 28, 2026',
    npmUrl: 'https://www.npmjs.com/package/dot-react-comment-lib/v/3.0.0',
    summary: 'Active v3.x release: zero-dependency CSS Modules, --drc-* tokens, vertical-slice core, and responsive UI. v3.0.0+ remains supported.',
  },
  features: V3_0_0_FEATURES.features,
  featureCategories: V3_0_0_FEATURES.featureCategories,
  references: REFERENCE_PRESETS,
  referenceGroups: REFERENCE_GROUPS,
  playground: {
    ...V3_0_1_PLAYGROUND,
    supportsVotes: false,
    supportsAttachments: false,
    supportsDrafts: false,
    supportsAntiSquish: false,
    installCommand: 'npm install dot-react-comment-lib@3.0.0',
  },
};

const V2_0_0_BUNDLE: VersionedDocsBundle = {
  meta: {
    version: '2.0.0',
    label: 'v2.0.0 (Stopped)',
    shortLabel: 'v2.0.0',
    isLatest: false,
    status: 'eol',
    publishedAt: 'Dec 23, 2026',
    npmUrl: 'https://www.npmjs.com/package/dot-react-comment-lib/v/2.0.0',
    summary: 'Support permanently stopped (v2.x EOL — no current or future updates). Upgrade to v3.x.',
  },
  features: V2_0_0_FEATURES.features,
  featureCategories: V2_0_0_FEATURES.featureCategories,
  references: REFERENCE_PRESETS,
  referenceGroups: REFERENCE_GROUPS,
  playground: {
    ...V3_0_1_PLAYGROUND,
    supportsFrameworkSwitcher: false,
    supportsVotes: false,
    supportsAttachments: false,
    supportsDrafts: false,
    supportsAntiSquish: false,
    installCommand: 'npm install dot-react-comment-lib@2.0.0',
  },
};

const V1_0_2_BUNDLE: VersionedDocsBundle = {
  meta: {
    version: '1.0.2',
    label: 'v1.0.2 (Stopped)',
    shortLabel: 'v1.0.2',
    isLatest: false,
    status: 'eol',
    publishedAt: 'Dec 21, 2026',
    npmUrl: 'https://www.npmjs.com/package/dot-react-comment-lib/v/1.0.2',
    summary: 'Support permanently stopped (v1.x EOL — no current or future updates). Upgrade to v3.x.',
  },
  features: V1_0_2_FEATURES.features,
  featureCategories: V1_0_2_FEATURES.featureCategories,
  references: REFERENCE_PRESETS,
  referenceGroups: REFERENCE_GROUPS,
  playground: {
    supportsMentions: false,
    supportsBasicFormatting: false,
    supportsSearchControl: false,
    supportsLinkifyUrls: false,
    supportsPin: true,
    supportsFrameworkSwitcher: false,
    supportsVotes: false,
    supportsAttachments: false,
    supportsDrafts: false,
    supportsAntiSquish: false,
    schemaPresets: ['default', 'typeorm'],
    defaultSchema: 'default',
    installCommand: 'npm install dot-react-comment-lib@1.0.2',
  },
};

const V1_0_1_BUNDLE: VersionedDocsBundle = {
  meta: {
    version: '1.0.1',
    label: 'v1.0.1 (Stopped)',
    shortLabel: 'v1.0.1',
    isLatest: false,
    status: 'eol',
    publishedAt: 'Nov 16, 2026',
    npmUrl: 'https://www.npmjs.com/package/dot-react-comment-lib/v/1.0.1',
    summary: 'Support permanently stopped (v1.x EOL — no current or future updates). Upgrade to v3.x.',
  },
  features: V1_0_1_FEATURES.features,
  featureCategories: V1_0_1_FEATURES.featureCategories,
  references: REFERENCE_PRESETS,
  referenceGroups: REFERENCE_GROUPS,
  playground: {
    ...V1_0_2_BUNDLE.playground,
    supportsPin: false,
    installCommand: 'npm install dot-react-comment-lib@1.0.1',
  },
};

const V1_0_0_BUNDLE: VersionedDocsBundle = {
  meta: {
    version: '1.0.0',
    label: 'v1.0.0 (Stopped)',
    shortLabel: 'v1.0.0',
    isLatest: false,
    status: 'eol',
    publishedAt: 'Aug 17, 2026',
    npmUrl: 'https://www.npmjs.com/package/dot-react-comment-lib/v/1.0.0',
    summary: 'Support permanently stopped (v1.x EOL — no current or future updates). Upgrade to v3.x.',
  },
  features: V1_0_0_FEATURES.features,
  featureCategories: V1_0_0_FEATURES.featureCategories,
  references: REFERENCE_PRESETS,
  referenceGroups: REFERENCE_GROUPS,
  playground: {
    ...V1_0_2_BUNDLE.playground,
    supportsPin: false,
    schemaPresets: ['default'],
    installCommand: 'npm install dot-react-comment-lib@1.0.0',
  },
};

export const VERSION_BUNDLES: Record<string, VersionedDocsBundle> = {
  '3.0.1': V3_0_1_BUNDLE,
  '3.0.0': V3_0_0_BUNDLE,
  '2.0.0': V2_0_0_BUNDLE,
  '1.0.2': V1_0_2_BUNDLE,
  '1.0.1': V1_0_1_BUNDLE,
  '1.0.0': V1_0_0_BUNDLE,
};

export const SUPPORTED_VERSIONS: VersionMeta[] = [
  V3_0_1_BUNDLE.meta,
  V3_0_0_BUNDLE.meta,
  V2_0_0_BUNDLE.meta,
  V1_0_2_BUNDLE.meta,
  V1_0_1_BUNDLE.meta,
  V1_0_0_BUNDLE.meta,
];

export const TOTAL_RELEASES = SUPPORTED_VERSIONS.length;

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
