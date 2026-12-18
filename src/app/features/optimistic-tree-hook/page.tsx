'use client';

import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { OptimisticTreeDemo } from '../../../components/showcase/demos/AdvancedFeatureDemos';

export default function OptimisticTreeHookPage() {
  return (
    <FeaturePageLayout slug="optimistic-tree-hook">
      <OptimisticTreeDemo />
    </FeaturePageLayout>
  );
}
