import type { Metadata } from 'next';
import { createRouteMetadata } from '../../metadata';
import { V2_CONFIG } from '../../../v1_0_2/config';
import { V2PlaygroundClient } from '../../../v1_0_2/components/PlaygroundClient';

export const metadata: Metadata = {
  ...createRouteMetadata({
    title: `Interactive Playground (${V2_CONFIG.shortLabel})`,
    description: `Interactive Playground for ${V2_CONFIG.shortLabel}.`,
    path: `${V2_CONFIG.basePath}/playground`,
  }),
  robots: { index: false, follow: true },
};

export default function V2PlaygroundPage() {
  return <V2PlaygroundClient />;
}
