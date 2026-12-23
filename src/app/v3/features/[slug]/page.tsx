import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { createRouteMetadata } from '../../../metadata';
import { V3_CONFIG } from '../../../../v3/config';
import { V3_0_0_FEATURES } from '../../../../v3/data/features';
import { V3FeaturePageLayout } from '../../../../v3/components/FeaturePageLayout';
import { renderV3FeatureDemo } from '../../../../v3/components/renderFeatureDemo';

interface V3FeaturePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return V3_0_0_FEATURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: V3FeaturePageProps): Promise<Metadata> {
  const { slug } = await params;
  const feature = V3_0_0_FEATURES.find((f) => f.slug === slug);
  if (!feature) return {};

  return {
    ...createRouteMetadata({
      title: `${feature.title} (${V3_CONFIG.shortLabel})`,
      description: feature.summary,
      path: `${V3_CONFIG.basePath}/features/${slug}`,
    }),
    robots: { index: false, follow: true },
  };
}

export default async function V3FeaturePage({ params }: V3FeaturePageProps) {
  const { slug } = await params;
  const feature = V3_0_0_FEATURES.find((f) => f.slug === slug);
  if (!feature) notFound();

  const demo = await renderV3FeatureDemo(slug);
  if (!demo) notFound();

  return <V3FeaturePageLayout slug={slug}>{demo}</V3FeaturePageLayout>;
}
