'use client';

import React from 'react';
import { PlaygroundClient } from '../../components/showcase/PlaygroundClient';
import { V1_CONFIG } from '../config';

export const V1PlaygroundClient: React.FC = () => (
  <PlaygroundClient version={V1_CONFIG.version} />
);
