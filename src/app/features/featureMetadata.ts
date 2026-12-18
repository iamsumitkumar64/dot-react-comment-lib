import type { Metadata } from 'next';
import { getFeatureBySlug } from '../../data/features';
import { createRouteMetadata } from '../metadata';

export function buildFeatureMetadata(slug: string): Metadata {
  const feature = getFeatureBySlug(slug);
  if (!feature) {
    return createRouteMetadata({
      title: 'Feature Documentation',
      description: 'Interactive documentation for dot-react-comment-lib.',
      path: `/features/${slug}`,
    });
  }

  return createRouteMetadata({
    title: feature.title,
    description: feature.summary,
    path: `/features/${feature.slug}`,
    keywords: ['dot-react-comment-lib', feature.category, ...feature.propsUsed],
  });
}
