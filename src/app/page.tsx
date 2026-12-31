import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { FEATURES } from '../data/features';
import { HomeDirectoryClient, NpmDownloadStats } from '../components/showcase/HomeDirectoryClient';
import { createRouteMetadata } from './metadata';

export const revalidate = 3600;

export const metadata: Metadata = createRouteMetadata({
  title: 'Feature Directory & Quick Start',
  description:
    'Explore all 12 modules of dot-react-comment-lib: zero-dependency CSS Modules & --drc-* tokens for React & Next.js, plus DB schema presets, nested threading, @mentions, reactions, search, and pagination.',
  path: '/',
});

function buildYearlyRanges(startDate: string, endDate: string): Array<[string, string]> {
  const ranges: Array<[string, string]> = [];
  let cursor = new Date(`${startDate}T00:00:00.000Z`);
  const end = new Date(`${endDate}T00:00:00.000Z`);

  while (cursor <= end) {
    const chunkEnd = new Date(cursor);
    chunkEnd.setUTCDate(chunkEnd.getUTCDate() + 364);
    const boundedEnd = chunkEnd < end ? chunkEnd : end;
    ranges.push([cursor.toISOString().slice(0, 10), boundedEnd.toISOString().slice(0, 10)]);
    cursor = new Date(boundedEnd);
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  return ranges;
}

async function fetchNpmStats(): Promise<NpmDownloadStats> {
  const pkg = 'dot-react-comment-lib';
  const today = new Date().toISOString().slice(0, 10);

  const fetchCount = async (url: string): Promise<number | null> => {
    try {
      const res = await fetch(url, {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3000),
      });
      if (!res.ok) return null;
      const data = (await res.json()) as { downloads?: number };
      return typeof data.downloads === 'number' ? data.downloads : null;
    } catch {
      return null;
    }
  };

  // npm /downloads/point enforces an 18-month max range per request; chunk into <= 365-day windows.
  const totalRanges = buildYearlyRanges('2024-01-01', today);
  const [weekly, monthly, yearly, ...totalChunks] = await Promise.all([
    fetchCount(`https://api.npmjs.org/downloads/point/last-week/${pkg}`),
    fetchCount(`https://api.npmjs.org/downloads/point/last-month/${pkg}`),
    fetchCount(`https://api.npmjs.org/downloads/point/last-year/${pkg}`),
    ...totalRanges.map(([start, end]) =>
      fetchCount(`https://api.npmjs.org/downloads/point/${start}:${end}/${pkg}`)
    ),
  ]);

  const validChunks = totalChunks.filter((val): val is number => val !== null);
  const total = validChunks.length > 0 ? validChunks.reduce((sum, val) => sum + val, 0) : null;

  return { total, weekly, monthly, yearly };
}

export default async function HomePage() {
  const npmStats = await fetchNpmStats();

  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 text-sm text-[var(--text-secondary)]">
          Loading directory...
        </div>
      }
    >
      <HomeDirectoryClient features={FEATURES} npmStats={npmStats} />
    </Suspense>
  );
}
