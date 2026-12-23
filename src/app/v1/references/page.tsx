import type { Metadata } from 'next';
import { createRouteMetadata } from '../../metadata';
import { V1_CONFIG } from '../../../v1/config';
import { V1ReferencesGallery } from '../../../v1/components/ReferencesGalleryClient';

export const metadata: Metadata = {
  ...createRouteMetadata({
    title: `Theme & Style Gallery (${V1_CONFIG.shortLabel})`,
    description: `Browse 16 customizable UI presets for ${V1_CONFIG.shortLabel}.`,
    path: `${V1_CONFIG.basePath}/references`,
  }),
  robots: { index: false, follow: true },
};

export default function V1ReferencesPage() {
  return <V1ReferencesGallery />;
}
