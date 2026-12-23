import type { Metadata } from 'next';
import { createRouteMetadata } from '../../metadata';
import { V3_CONFIG } from '../../../v3/config';
import { V3PlaygroundClient } from '../../../v3/components/PlaygroundClient';

export const metadata: Metadata = {
  ...createRouteMetadata({
    title: `Interactive Playground (${V3_CONFIG.shortLabel})`,
    description: `Interactive Playground for ${V3_CONFIG.shortLabel}.`,
    path: `${V3_CONFIG.basePath}/playground`,
  }),
  robots: { index: false, follow: true },
};

export default function V3PlaygroundPage() {
  return <V3PlaygroundClient />;
}
