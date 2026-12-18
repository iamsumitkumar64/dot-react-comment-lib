'use client';

import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { ThreadingNestingDemo } from '../../../components/showcase/demos/CoreFeatureDemos';

export default function ThreadingNestingPage() {
  return (
    <FeaturePageLayout slug="threading-nesting">
      <ThreadingNestingDemo />
    </FeaturePageLayout>
  );
}
