'use client';

import { useFlag } from '@unleash/nextjs';
import { useEffect } from 'react';
import { useAnalytics } from '#/packages/analytics';

export const useFlagWithAnalytics = (flagName: string) => {
  const analytics = useAnalytics();

  const flag = useFlag(flagName);

  useEffect(() => {
    analytics.trackExperiment(flagName, flag);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flag]);

  return flag;
};
