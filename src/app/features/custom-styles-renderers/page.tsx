import type { Metadata } from 'next';
import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { CustomStylesRenderersDemo } from '../../../components/showcase/demos/AdvancedFeatureDemos';
import { buildFeatureMetadata } from '../featureMetadata';

export const metadata: Metadata = buildFeatureMetadata('custom-styles-renderers');

export default function CustomStylesRenderersPage() {
  return (
    <FeaturePageLayout slug="custom-styles-renderers">
      <CustomStylesRenderersDemo />
    </FeaturePageLayout>
  );
}
