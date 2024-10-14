import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { FlagProvider } from '@unleash/nextjs';
import React, { ReactNode } from 'react';
import { AnalyticsProvider } from '#/packages/analytics';
import { SessionProvider } from '#/src/context/session/SessionContext';
import { ToastifyProvider } from '#/src/context/toastify';
import { mockUnleashClient } from './mockUnleashClient';

export const withMockedProviders = (children: ReactNode) => {
  const queryClient = new QueryClient();

  return (
    <FlagProvider unleashClient={mockUnleashClient({}, true)}>
      <QueryClientProvider client={queryClient}>
        <SessionProvider>
          <AnalyticsProvider writeKey='NO_KEY'>
            <ToastifyProvider>{children}</ToastifyProvider>
          </AnalyticsProvider>
        </SessionProvider>
      </QueryClientProvider>
    </FlagProvider>
  );
};
