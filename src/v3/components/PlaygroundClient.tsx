'use client';

import React from 'react';
import { PlaygroundClient } from '../../components/showcase/PlaygroundClient';
import { V3_CONFIG } from '../config';

export const V3PlaygroundClient: React.FC = () => (
  <PlaygroundClient version={V3_CONFIG.version} />
);
