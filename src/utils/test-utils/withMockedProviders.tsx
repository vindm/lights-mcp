import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { FlagProvider } from '@unleash/nextjs';
import React, { ReactNode } from 'react';
import { ChatWithDataProvider } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { AnalyticsProvider } from '#/packages/analytics';
import { ContentItemActionsProvider } from '#/packages/content-item/components/ContentItemActionsProvider';
import { SessionProvider } from '#/src/context/session/SessionContext';
import { ToastifyProvider } from '#/src/context/toastify';
import { mockUnleashClient } from './mockUnleashClient';

export type WithMockedProvidersOpts = {
  flags?: { [name: string]: boolean };
  unleashDefaultValue?: boolean;
};

export const withMockedProviders = (children: ReactNode, opts?: WithMockedProvidersOpts) => {
  const { flags = {}, unleashDefaultValue = false } = opts || {};
  const queryClient = new QueryClient();

  return (
    <FlagProvider unleashClient={mockUnleashClient(flags, unleashDefaultValue)}>
      <QueryClientProvider client={queryClient}>
        <SessionProvider>
          <AnalyticsProvider writeKey='NO_KEY'>
            <ToastifyProvider>
              <ContentItemActionsProvider>{children}</ContentItemActionsProvider>
            </ToastifyProvider>
          </AnalyticsProvider>
        </SessionProvider>
      </QueryClientProvider>
    </FlagProvider>
  );
};
