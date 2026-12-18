import type { Metadata } from 'next';
import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { PaginationDemo } from '../../../components/showcase/demos/AdvancedFeatureDemos';
import { buildFeatureMetadata } from '../featureMetadata';

export const metadata: Metadata = buildFeatureMetadata('pagination-lazy-replies');

export default function PaginationLazyRepliesPage() {
  return (
    <FeaturePageLayout slug="pagination-lazy-replies">
      <PaginationDemo />
    </FeaturePageLayout>
  );
}
