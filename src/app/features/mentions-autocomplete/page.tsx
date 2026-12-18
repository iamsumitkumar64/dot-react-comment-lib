'use client';

import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { MentionsDemo } from '../../../components/showcase/demos/CoreFeatureDemos';

export default function MentionsAutocompletePage() {
  return (
    <FeaturePageLayout slug="mentions-autocomplete">
      <MentionsDemo />
    </FeaturePageLayout>
  );
}
