import type { Metadata } from 'next';
import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { SearchDeepLinkDemo } from '../../../components/showcase/demos/AdvancedFeatureDemos';
import { buildFeatureMetadata } from '../featureMetadata';

export const metadata: Metadata = buildFeatureMetadata('search-deep-linking');

export default function SearchDeepLinkingPage() {
  return (
    <FeaturePageLayout slug="search-deep-linking">
      <SearchDeepLinkDemo />
    </FeaturePageLayout>
  );
}
