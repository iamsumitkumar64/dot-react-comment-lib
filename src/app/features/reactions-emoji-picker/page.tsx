import type { Metadata } from 'next';
import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { ReactionsDemo } from '../../../components/showcase/demos/CoreFeatureDemos';
import { buildFeatureMetadata } from '../featureMetadata';

export const metadata: Metadata = buildFeatureMetadata('reactions-emoji-picker');

export default function ReactionsEmojiPickerPage() {
  return (
    <FeaturePageLayout slug="reactions-emoji-picker">
      <ReactionsDemo />
    </FeaturePageLayout>
  );
}
