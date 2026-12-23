import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { createRouteMetadata } from '../../../metadata';
import { V2_CONFIG } from '../../../../v2/config';
import { V2_0_0_FEATURES } from '../../../../v2/data/features';
import { V2FeaturePageLayout } from '../../../../v2/components/FeaturePageLayout';
import { renderV2FeatureDemo } from '../../../../v2/components/renderFeatureDemo';

interface V2FeaturePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return V2_0_0_FEATURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: V2FeaturePageProps): Promise<Metadata> {
  const { slug } = await params;
  const feature = V2_0_0_FEATURES.find((f) => f.slug === slug);
  if (!feature) return {};

  return {
    ...createRouteMetadata({
      title: `${feature.title} (${V2_CONFIG.shortLabel})`,
      description: feature.summary,
      path: `${V2_CONFIG.basePath}/features/${slug}`,
    }),
    robots: { index: false, follow: true },
  };
}

export default async function V2FeaturePage({ params }: V2FeaturePageProps) {
  const { slug } = await params;
  const feature = V2_0_0_FEATURES.find((f) => f.slug === slug);
  if (!feature) notFound();

  const demo = await renderV2FeatureDemo(slug);
  if (!demo) notFound();

  return <V2FeaturePageLayout slug={slug}>{demo}</V2FeaturePageLayout>;
}
