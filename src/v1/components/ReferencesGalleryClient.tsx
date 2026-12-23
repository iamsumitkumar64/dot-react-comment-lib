'use client';

import React from 'react';
import { ReferencesGalleryClient } from '../../components/showcase/ReferencesGalleryClient';
import { REFERENCE_GROUPS, REFERENCE_PRESETS } from '../../data/referencePresets';
import { V1_CONFIG } from '../config';

export const V1ReferencesGallery: React.FC = () => (
  <ReferencesGalleryClient
    presets={REFERENCE_PRESETS}
    groups={REFERENCE_GROUPS}
    version={V1_CONFIG.version}
  />
);
