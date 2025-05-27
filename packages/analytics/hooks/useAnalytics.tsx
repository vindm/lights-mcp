'use client';

import { useContext } from 'react';
import { AnalyticsContext } from '../AnalyticsProvider';

export const useAnalytics = () => {
  const result = useContext(AnalyticsContext);

  if (!result) {
    throw new Error('Context used outside of its Provider!');
  }

  return result;
};
