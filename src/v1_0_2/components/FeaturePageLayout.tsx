'use client';

import React from 'react';
import { FeaturePageLayout } from '../../components/showcase/FeaturePageLayout';
import { V2_CONFIG } from '../config';

export const V2FeaturePageLayout: React.FC<{ slug: string; children: React.ReactNode }> = ({
  slug,
  children,
}) => (
  <FeaturePageLayout slug={slug} version={V2_CONFIG.version}>
    {children}
  </FeaturePageLayout>
);
