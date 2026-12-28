import type { FeatureCategory, FeatureDefinition } from '../features';
import type { ReferenceGroup, ReferencePreset } from '../referencePresets';

export interface PlaygroundCapabilities {
  supportsMentions: boolean;
  supportsBasicFormatting: boolean;
  supportsSearchControl: boolean;
  supportsLinkifyUrls: boolean;
  supportsPin: boolean;
  supportsFrameworkSwitcher?: boolean;
  supportsVotes?: boolean;
  supportsAttachments?: boolean;
  supportsDrafts?: boolean;
  supportsAntiSquish?: boolean;
  schemaPresets: string[];
  defaultSchema: string;
  installCommand: string;
}

export interface VersionMeta {
  version: string;
  label: string;
  shortLabel: string;
  isLatest: boolean;
  status: 'latest' | 'supported' | 'eol';
  publishedAt: string;
  npmUrl: string;
  summary: string;
  runtimeNote?: string;
}

export interface VersionedDocsBundle {
  meta: VersionMeta;
  features: FeatureDefinition[];
  featureCategories: FeatureCategory[];
  references: ReferencePreset[];
  referenceGroups: ReferenceGroup[];
  playground: PlaygroundCapabilities;
}
