'use client';

import {
  FlagProvider as BaseFlagProvider,
  type IMutableContext,
  type IToggle
} from '@unleash/nextjs';
import React from 'react';

export const FlagProvider = (props: {
  children: React.ReactNode;
  flagsConfig?: {
    bootstrap: IToggle[];
    context: IMutableContext;
  };
}) => {
  const { children, flagsConfig } = props;

  return <BaseFlagProvider config={flagsConfig}>{children}</BaseFlagProvider>;
};
