'use client';

import React from 'react';
import { PlaygroundClient } from '../../components/showcase/PlaygroundClient';
import { V2_CONFIG } from '../config';

export const V2PlaygroundClient: React.FC = () => (
  <PlaygroundClient version={V2_CONFIG.version} />
);
