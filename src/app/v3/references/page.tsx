import type { Metadata } from 'next';
import { createRouteMetadata } from '../../metadata';
import { V3_CONFIG } from '../../../v3/config';
import { V3ReferencesGallery } from '../../../v3/components/ReferencesGalleryClient';

export const metadata: Metadata = {
  ...createRouteMetadata({
    title: `Theme & Style Gallery (${V3_CONFIG.shortLabel})`,
    description: `Browse 16 customizable UI presets for ${V3_CONFIG.shortLabel}.`,
    path: `${V3_CONFIG.basePath}/references`,
  }),
  robots: { index: false, follow: true },
};

export default function V3ReferencesPage() {
  return <V3ReferencesGallery />;
}
