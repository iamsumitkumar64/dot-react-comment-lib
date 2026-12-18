'use client';

import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { SoftDeleteModerationDemo } from '../../../components/showcase/demos/AdvancedFeatureDemos';

export default function SoftDeleteModerationPage() {
  return (
    <FeaturePageLayout slug="soft-delete-moderation">
      <SoftDeleteModerationDemo />
    </FeaturePageLayout>
  );
}
