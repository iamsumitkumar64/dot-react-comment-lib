import type { Metadata } from 'next';
import { createRouteMetadata } from '../../metadata';
import { V1_CONFIG } from '../../../v1/config';
import { V1PlaygroundClient } from '../../../v1/components/PlaygroundClient';

export const metadata: Metadata = {
  ...createRouteMetadata({
    title: `Interactive Playground (${V1_CONFIG.shortLabel})`,
    description: `Interactive Playground for ${V1_CONFIG.shortLabel}.`,
    path: `${V1_CONFIG.basePath}/playground`,
  }),
  robots: { index: false, follow: true },
};

export default function V1PlaygroundPage() {
  return <V1PlaygroundClient />;
}
