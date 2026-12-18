import type { Metadata } from 'next';
import { REFERENCE_PRESETS } from '../../data/referencePresets';
import { ReferencesGalleryClient } from '../../components/showcase/ReferencesGalleryClient';
import { createRouteMetadata } from '../metadata';

export const metadata: Metadata = createRouteMetadata({
  title: '16 UI Reference & Theme Gallery',
  description:
    'Browse 16 customizable UI presets for NestedComments (Modern SaaS, Robotic HUD, Liquid Glass, Neo-Brutalist, CRT Terminal, and more) with live preview and copyable code.',
  path: '/references',
});

export default function ReferencesPage() {
  return <ReferencesGalleryClient presets={REFERENCE_PRESETS} />;
}
