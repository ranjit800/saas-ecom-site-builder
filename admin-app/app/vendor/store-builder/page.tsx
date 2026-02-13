'use client';

import React from 'react';
import { StoreBuilderProvider } from '@/context/StoreBuilderContext';
import { StoreEditor } from './StoreEditor';

export default function StoreBuilderPage() {
  return (
    <StoreBuilderProvider>
      <StoreEditor />
    </StoreBuilderProvider>
  );
}
