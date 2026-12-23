import type { Metadata } from 'next';
import { PlaygroundClient } from '../../components/showcase/PlaygroundClient';
import { createRouteMetadata } from '../metadata';

export const metadata: Metadata = createRouteMetadata({
  title: 'Interactive Playground & Live Code Generator',
  description:
    'Test NestedComments props, RBAC roles, sorting, maxDepth, mentions, reactions, and copy the exact live-synced JSX configuration.',
  path: '/playground',
});

export default function PlaygroundPage() {
  return <PlaygroundClient version="3.0.0" />;
}
