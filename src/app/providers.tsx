'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { FlagProvider, type IMutableContext, type IToggle } from '@unleash/nextjs';
import React from 'react';
import { AnalyticsProvider as BaseAnalyticsProvider } from '#/packages/analytics';
import { SessionProvider, SessionProviderProps } from '#/src/api/session/SessionContext';
import { getQueryClient } from '#/src/libs/queryClient/getQueryClient';
import { ToastifyProvider } from '#/src/libs/toastify/toastify';

export const AnalyticsProvider = (props: { writeKey: string; children: React.ReactNode }) => (
  <BaseAnalyticsProvider {...props} />
);

export const Providers = (props: {
  children: React.ReactNode;
  session: SessionProviderProps['session'];
  analyticsApiKey: string;
  queryClient?: QueryClient;
  flagsConfig?: {
    bootstrap: IToggle[];
    context: IMutableContext;
  };
}) => {
  const { children, session, analyticsApiKey, flagsConfig, queryClient = getQueryClient() } = props;

  return (
    <FlagProvider config={flagsConfig}>
      <QueryClientProvider client={queryClient}>
        <SessionProvider session={session}>
          <AnalyticsProvider writeKey={analyticsApiKey}>
            <ToastifyProvider>{children}</ToastifyProvider>
          </AnalyticsProvider>
        </SessionProvider>
      </QueryClientProvider>
    </FlagProvider>
  );
};

export const BaseProviders = (props: {
  children: React.ReactNode;
  session: SessionProviderProps['session'];
  analyticsApiKey: string;
}) => {
  const { children, session, analyticsApiKey } = props;

  return (
    <SessionProvider session={session}>
      <AnalyticsProvider writeKey={analyticsApiKey}>{children}</AnalyticsProvider>
    </SessionProvider>
  );
};

export default Providers;
