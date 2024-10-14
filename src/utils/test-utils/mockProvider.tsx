import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { FlagProvider } from '@unleash/nextjs';
import { ReactNode } from 'react';
import { mockUnleashClient } from './mockUnleashClient';

// TODO: This will be removed on next unit test spring cleaning
export const withMockedProviders = (children: ReactNode) => {
  const queryClient = new QueryClient();

  return (
    <FlagProvider unleashClient={mockUnleashClient({}, true)}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </FlagProvider>
  );
};
