'use client';

import React from 'react';
import { ReferencesGalleryClient } from '../../components/showcase/ReferencesGalleryClient';
import { REFERENCE_GROUPS, REFERENCE_PRESETS } from '../../data/referencePresets';
import { V2_CONFIG } from '../config';

export const V2ReferencesGallery: React.FC = () => (
  <ReferencesGalleryClient
    presets={REFERENCE_PRESETS}
    groups={REFERENCE_GROUPS}
    version={V2_CONFIG.version}
  />
);
