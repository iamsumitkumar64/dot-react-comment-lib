import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { createRouteMetadata } from '../../../metadata';
import { V1_CONFIG } from '../../../../v1/config';
import { V1_0_0_FEATURES } from '../../../../v1/data/features';
import { V1FeaturePageLayout } from '../../../../v1/components/FeaturePageLayout';
import { renderV1FeatureDemo } from '../../../../v1/components/renderFeatureDemo';

interface V1FeaturePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return V1_0_0_FEATURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: V1FeaturePageProps): Promise<Metadata> {
  const { slug } = await params;
  const feature = V1_0_0_FEATURES.find((f) => f.slug === slug);
  if (!feature) return {};

  return {
    ...createRouteMetadata({
      title: `${feature.title} (${V1_CONFIG.shortLabel})`,
      description: feature.summary,
      path: `${V1_CONFIG.basePath}/features/${slug}`,
    }),
    robots: { index: false, follow: true },
  };
}

export default async function V1FeaturePage({ params }: V1FeaturePageProps) {
  const { slug } = await params;
  const feature = V1_0_0_FEATURES.find((f) => f.slug === slug);
  if (!feature) notFound();

  const demo = await renderV1FeatureDemo(slug);
  if (!demo) notFound();

  return <V1FeaturePageLayout slug={slug}>{demo}</V1FeaturePageLayout>;
}
