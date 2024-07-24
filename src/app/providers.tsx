'use client';

import { datadogRum } from '@datadog/browser-rum';
import { QueryClient, QueryClientProvider, isServer } from '@tanstack/react-query';
import { FlagProvider, type IMutableContext, type IToggle } from '@unleash/nextjs';
import { Amplify } from 'aws-amplify';
import React from 'react';
import { ToastProvider } from '#/packages/ui';
import { AnalyticsProvider } from '#/src/app/analytics';
import amplifyConfig from '#/src/config/amplifyConfig';
import { SessionProvider, SessionProviderProps } from '#/src/context/session/SessionContext';

Amplify.configure(amplifyConfig, { ssr: true });

// import { cognitoUserPoolsTokenProvider } from 'aws-amplify/auth/cognito';
// import { CookieStorage } from 'aws-amplify/utils';
// import cookieStorageConfig from '#/src/config/cookieStorageConfig';
// cognitoUserPoolsTokenProvider.setKeyValueStorage(new CookieStorage(cookieStorageConfig));

if (['production', 'preview'].includes(process.env.NEXT_PUBLIC_VERCEL_ENV)) {
  datadogRum.init({
    applicationId: '60e4af23-0265-4ccd-8b0b-eb44b8f0df01',
    clientToken: 'pube678e01f142f71e0bf16802cede0a9aa',
    site: 'datadoghq.com',
    service: process.env.NEXT_PUBLIC_DD_SERVICE,
    env: process.env.NEXT_PUBLIC_VERCEL_ENV,
    version: process.env.NEXT_PUBLIC_APP_VERSION,
    sessionSampleRate: 100,
    sessionReplaySampleRate: 100,
    trackUserInteractions: true,
    trackResources: true,
    trackLongTasks: true,
    defaultPrivacyLevel: 'mask-user-input'
  });
}

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // With SSR, we usually want to set some default staleTime
        // above 0 to avoid refetching immediately on the client
        staleTime: 60 * 1000
      }
    }
  });
}

let browserQueryClient: QueryClient | undefined = undefined;

function getQueryClient() {
  if (isServer) {
    // Server: always make a new query client
    return makeQueryClient();
  } else {
    // Browser: make a new query client if we don't already have one
    // This is very important, so we don't re-make a new client if React
    // suspends during the initial render. This may not be needed if we
    // have a suspense boundary BELOW the creation of the query client
    if (!browserQueryClient) {
      browserQueryClient = makeQueryClient();
    }
    return browserQueryClient;
  }
}

export default function Providers(props: {
  children: React.ReactNode;
  session: SessionProviderProps['session'];
  flagsConfig?: {
    bootstrap: IToggle[];
    context: IMutableContext;
  };
}) {
  const { children, session, flagsConfig } = props;

  // NOTE: Avoid useState when initializing the query client if you don't
  //       have a suspense boundary between this and the code that may
  //       suspend because React will throw away the client on the initial
  //       render if it suspends and there is no boundary
  const queryClient = getQueryClient();

  return (
    <FlagProvider config={flagsConfig}>
      <QueryClientProvider client={queryClient}>
        <SessionProvider session={session}>
          <AnalyticsProvider writeKey={process.env.NEXT_PUBLIC_SEGMENT_WRITE_KEY}>
            <ToastProvider>{children}</ToastProvider>
          </AnalyticsProvider>
        </SessionProvider>
      </QueryClientProvider>
    </FlagProvider>
  );
}
