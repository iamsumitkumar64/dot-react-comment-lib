#!/usr/bin/env node
/**
 * Scaffolds a new immutable docs version snapshot from the current latest docs data.
 * Usage: node scripts/snapshot-version.mjs 1.1.0
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const targetVersion = process.argv[2]?.replace(/^v/, '').trim();
if (!targetVersion || !/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(targetVersion)) {
  console.error('Usage: node scripts/snapshot-version.mjs <semver> (e.g. 1.1.0)');
  process.exit(1);
}

const versionsDir = path.join(process.cwd(), 'src', 'data', 'versions');
const targetDir = path.join(versionsDir, `v${targetVersion}`);

try {
  await fs.access(targetDir);
  console.error(`Snapshot directory already exists: ${targetDir}`);
  process.exit(1);
} catch {
  // Expected: directory does not exist yet
}

await fs.mkdir(targetDir, { recursive: true });

const featuresSrc = await fs.readFile(path.join(process.cwd(), 'src', 'data', 'features.ts'), 'utf8');
const referencesSrc = await fs.readFile(
  path.join(process.cwd(), 'src', 'data', 'referencePresets.ts'),
  'utf8'
);

await fs.writeFile(
  path.join(targetDir, 'features.ts'),
  featuresSrc.replaceAll("from '../lib'", "from '../../../lib'"),
  'utf8'
);

await fs.writeFile(
  path.join(targetDir, 'referencePresets.ts'),
  referencesSrc.replaceAll("from '../lib'", "from '../../../lib'"),
  'utf8'
);

const indexContent = `import type { VersionedDocsBundle } from '../types';
import { FEATURE_CATEGORIES, FEATURES } from './features';
import { REFERENCE_GROUPS, REFERENCE_PRESETS } from './referencePresets';

export const V${targetVersion.replace(/[^a-zA-Z0-9]/g, '_')}_BUNDLE: VersionedDocsBundle = {
  meta: {
    version: '${targetVersion}',
    label: 'v${targetVersion}',
    shortLabel: 'v${targetVersion}',
    isLatest: false,
    releasedAt: '${new Date().toISOString().slice(0, 7)}',
    status: 'legacy',
    summary: 'Docs snapshot for v${targetVersion}.',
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
    installCommand: 'npm install dot-react-comment-lib@${targetVersion}',
  },
};
`;

await fs.writeFile(path.join(targetDir, 'index.ts'), indexContent, 'utf8');

console.log(`Created docs snapshot at src/data/versions/v${targetVersion}/`);
console.log('Next step: Register it in src/data/versions/index.ts (VERSION_BUNDLES & SUPPORTED_VERSIONS).');
