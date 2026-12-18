'use client';

import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { SearchDeepLinkDemo } from '../../../components/showcase/demos/AdvancedFeatureDemos';

export default function SearchDeepLinkingPage() {
  return (
    <FeaturePageLayout slug="search-deep-linking">
      <SearchDeepLinkDemo />
    </FeaturePageLayout>
  );
}
