import type { Metadata } from 'next';
import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { ThreadingNestingDemo } from '../../../components/showcase/demos/CoreFeatureDemos';
import { buildFeatureMetadata } from '../featureMetadata';

export const metadata: Metadata = buildFeatureMetadata('threading-nesting');

export default function ThreadingNestingPage() {
  return (
    <FeaturePageLayout slug="threading-nesting">
      <ThreadingNestingDemo />
    </FeaturePageLayout>
  );
}
