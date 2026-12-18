import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { FEATURES } from '../data/features';
import { HomeDirectoryClient } from '../components/showcase/HomeDirectoryClient';
import { createRouteMetadata } from './metadata';

export const metadata: Metadata = createRouteMetadata({
  title: 'Feature Directory & Quick Start',
  description:
    'Explore all 11 modules of dot-react-comment-lib: DB schema adapters (TypeORM, Prisma, Supabase), nested threading, @mentions, reactions, search, pagination, and live code.',
  path: '/',
});

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 text-sm text-[var(--text-secondary)]">
          Loading directory...
        </div>
      }
    >
      <HomeDirectoryClient features={FEATURES} />
    </Suspense>
  );
}
