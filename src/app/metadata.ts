import type { Metadata } from 'next';

export const SITE_URL = 'https://dot-react-comment-lib.vercel.app';
export const SITE_NAME = 'dot-react-comment-lib';

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Universal Threaded Comments for React & Next.js`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Framework-agnostic nested threaded comments for React and Next.js. Works out-of-the-box with Tailwind, Plain CSS, HeroUI, Ant Design, or MUI, plus DB schema presets, @mentions, reactions, search, and pagination.',
  keywords: [
    'dot-react-comment-lib',
    'react comments',
    'nested comments',
    'threaded comments',
    'nextjs comments',
    'tailwind comments',
    'heroui comments',
    'antd comments',
    'headless react comments',
    'mui comments',
    'typeorm comment schema',
    'prisma comment schema',
    'react hook form',
  ],
  authors: [{ name: 'Sumit Kumar (dot)', url: 'https://github.com/iamsumitkumar64' }],
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    url: SITE_URL,
    title: `${SITE_NAME} | Universal Threaded Comments for React & Next.js`,
    description:
      'Nested threaded comments for React 18/19 & Next.js App Router with DB schema presets, @mentions, reactions, RBAC permissions, and live code.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} | Universal Threaded Comments for React & Next.js`,
    description:
      'Nested threaded comments for React 18/19 & Next.js App Router with DB schema presets, @mentions, reactions, and live code.',
  },
};

export function createRouteMetadata(options: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = `${SITE_URL}${options.path}`;
  return {
    title: options.title,
    description: options.description,
    keywords: options.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${options.title} | ${SITE_NAME}`,
      description: options.description,
      url,
      siteName: SITE_NAME,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${options.title} | ${SITE_NAME}`,
      description: options.description,
    },
  };
}
