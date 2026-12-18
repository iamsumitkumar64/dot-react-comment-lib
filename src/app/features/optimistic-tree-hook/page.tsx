import type { Metadata } from 'next';
import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { OptimisticTreeDemo } from '../../../components/showcase/demos/AdvancedFeatureDemos';
import { buildFeatureMetadata } from '../featureMetadata';

export const metadata: Metadata = buildFeatureMetadata('optimistic-tree-hook');

export default function OptimisticTreeHookPage() {
  return (
    <FeaturePageLayout slug="optimistic-tree-hook">
      <OptimisticTreeDemo />
    </FeaturePageLayout>
  );
}
