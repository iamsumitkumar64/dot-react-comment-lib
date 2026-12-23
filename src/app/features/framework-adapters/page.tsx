import type { Metadata } from 'next';
import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { FrameworkAdapterDemo } from '../../../components/showcase/demos/FrameworkAdapterDemo';
import { buildFeatureMetadata } from '../featureMetadata';

export const metadata: Metadata = buildFeatureMetadata('framework-adapters');

export default function FrameworkAdaptersPage() {
  return (
    <FeaturePageLayout slug="framework-adapters">
      <FrameworkAdapterDemo />
    </FeaturePageLayout>
  );
}
