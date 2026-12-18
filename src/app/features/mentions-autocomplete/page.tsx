import type { Metadata } from 'next';
import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { MentionsDemo } from '../../../components/showcase/demos/CoreFeatureDemos';
import { buildFeatureMetadata } from '../featureMetadata';

export const metadata: Metadata = buildFeatureMetadata('mentions-autocomplete');

export default function MentionsAutocompletePage() {
  return (
    <FeaturePageLayout slug="mentions-autocomplete">
      <MentionsDemo />
    </FeaturePageLayout>
  );
}
