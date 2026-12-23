import type { Metadata } from 'next';
import { createRouteMetadata } from '../../metadata';
import { V2_CONFIG } from '../../../v1_0_2/config';
import { V2ReferencesGallery } from '../../../v1_0_2/components/ReferencesGalleryClient';

export const metadata: Metadata = {
  ...createRouteMetadata({
    title: `Theme & Style Gallery (${V2_CONFIG.shortLabel})`,
    description: `Browse 16 customizable UI presets for ${V2_CONFIG.shortLabel}.`,
    path: `${V2_CONFIG.basePath}/references`,
  }),
  robots: { index: false, follow: true },
};

export default function V2ReferencesPage() {
  return <V2ReferencesGallery />;
}
