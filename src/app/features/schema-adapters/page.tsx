import fs from 'node:fs/promises';
import path from 'node:path';
import type { Metadata } from 'next';
import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { SchemaAdaptersDemo } from '../../../components/showcase/demos/CoreFeatureDemos';
import { buildFeatureMetadata } from '../featureMetadata';

export const metadata: Metadata = buildFeatureMetadata('schema-adapters');

export default async function SchemaAdaptersPage() {
  const schemaDir = path.join(process.cwd(), 'db-schema');
  const [chatEntityCode, userEntityCode] = await Promise.all([
    fs.readFile(path.join(schemaDir, 'chat-db.entity.ts'), 'utf8'),
    fs.readFile(path.join(schemaDir, 'user.entity.ts'), 'utf8'),
  ]);

  return (
    <FeaturePageLayout slug="schema-adapters">
      <SchemaAdaptersDemo chatEntityCode={chatEntityCode} userEntityCode={userEntityCode} />
    </FeaturePageLayout>
  );
}
