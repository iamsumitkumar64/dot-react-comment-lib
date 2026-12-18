import type { MetadataRoute } from 'next';
import { FEATURES } from '../data/features';
import { SITE_URL } from './metadata';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/references`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/playground`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ];

  const featureRoutes: MetadataRoute.Sitemap = FEATURES.map((feature) => ({
    url: `${SITE_URL}/features/${feature.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...coreRoutes, ...featureRoutes];
}
