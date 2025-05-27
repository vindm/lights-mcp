import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { FlagProvider } from '@unleash/nextjs';
import React, { ReactNode } from 'react';
import { AnalyticsProvider } from '#/packages/analytics';
import { ContentItemActionsProvider } from '#/packages/content-item/components/ContentItemActionsProvider';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { ToastifyProvider } from '#/src/libs/toastify/toastify';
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
        <WorkspaceProvider>
          <AnalyticsProvider writeKey='NO_KEY'>
            <ToastifyProvider>
              <ContentItemActionsProvider>{children}</ContentItemActionsProvider>
            </ToastifyProvider>
          </AnalyticsProvider>
        </WorkspaceProvider>
      </QueryClientProvider>
    </FlagProvider>
  );
};
