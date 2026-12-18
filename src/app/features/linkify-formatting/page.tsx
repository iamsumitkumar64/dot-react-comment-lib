import type { Metadata } from 'next';
import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { LinkifyFormattingDemo } from '../../../components/showcase/demos/CoreFeatureDemos';
import { buildFeatureMetadata } from '../featureMetadata';

export const metadata: Metadata = buildFeatureMetadata('linkify-formatting');

export default function LinkifyFormattingPage() {
  return (
    <FeaturePageLayout slug="linkify-formatting">
      <LinkifyFormattingDemo />
    </FeaturePageLayout>
  );
}
