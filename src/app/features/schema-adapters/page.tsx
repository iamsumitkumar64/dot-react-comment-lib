'use client';

import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { SchemaAdaptersDemo } from '../../../components/showcase/demos/CoreFeatureDemos';

export default function SchemaAdaptersPage() {
  return (
    <FeaturePageLayout slug="schema-adapters">
      <SchemaAdaptersDemo />
    </FeaturePageLayout>
  );
}
