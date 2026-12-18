import type { Metadata } from 'next';
import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { PermissionsDemo } from '../../../components/showcase/demos/AdvancedFeatureDemos';
import { buildFeatureMetadata } from '../featureMetadata';

export const metadata: Metadata = buildFeatureMetadata('permissions-rbac');

export default function PermissionsRbacPage() {
  return (
    <FeaturePageLayout slug="permissions-rbac">
      <PermissionsDemo />
    </FeaturePageLayout>
  );
}
