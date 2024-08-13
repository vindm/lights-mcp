import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { FlagProvider } from '@unleash/nextjs';
import React from 'react';
import { ToastProvider } from '#/packages/ui';
import { mockUnleashClient } from './mockUnleashClient';

export const withMockedProviders = (children: React.ReactElement) => {
  const queryClient = new QueryClient();

  return (
    <FlagProvider unleashClient={mockUnleashClient({}, true)}>
      <QueryClientProvider client={queryClient}>
        <ToastProvider>{children}</ToastProvider>
      </QueryClientProvider>
    </FlagProvider>
  );
};
