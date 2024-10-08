import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { FlagProvider } from '@unleash/nextjs';
import React from 'react';
import { AnalyticsProvider } from '#/packages/analytics/analytics';
import { mockUnleashClient } from './mockUnleashClient';

export const withMockedProviders = (children: React.ReactElement) => {
  const queryClient = new QueryClient();

  return (
    <FlagProvider unleashClient={mockUnleashClient({}, true)}>
      <QueryClientProvider client={queryClient}>
        <AnalyticsProvider writeKey='NO_KEY'>{children}</AnalyticsProvider>
      </QueryClientProvider>
    </FlagProvider>
  );
};
