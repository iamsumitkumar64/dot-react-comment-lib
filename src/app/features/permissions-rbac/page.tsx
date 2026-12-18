'use client';

import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { PermissionsDemo } from '../../../components/showcase/demos/AdvancedFeatureDemos';

export default function PermissionsRbacPage() {
  return (
    <FeaturePageLayout slug="permissions-rbac">
      <PermissionsDemo />
    </FeaturePageLayout>
  );
}
