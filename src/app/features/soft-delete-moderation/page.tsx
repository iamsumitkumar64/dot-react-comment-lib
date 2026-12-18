import type { Metadata } from 'next';
import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { SoftDeleteModerationDemo } from '../../../components/showcase/demos/AdvancedFeatureDemos';
import { buildFeatureMetadata } from '../featureMetadata';

export const metadata: Metadata = buildFeatureMetadata('soft-delete-moderation');

export default function SoftDeleteModerationPage() {
  return (
    <FeaturePageLayout slug="soft-delete-moderation">
      <SoftDeleteModerationDemo />
    </FeaturePageLayout>
  );
}
