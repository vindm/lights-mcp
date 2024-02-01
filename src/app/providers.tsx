'use client';

import React, { useState } from 'react';
import { datadogRum } from '@datadog/browser-rum';
import { FlagProvider } from '@unleash/nextjs/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Amplify } from 'aws-amplify';
import amplifyConfig from '#/src/config/amplifyConfig';
import { SessionProvider } from '#/src/context/session/SessionContext';
import { AnalyticsProvider } from '#/src/app/analytics';
import { cognitoUserPoolsTokenProvider } from 'aws-amplify/auth/cognito';
import { CookieStorage } from 'aws-amplify/utils';
import cookieStorageConfig from '#/src/config/cookieStorageConfig';

Amplify.configure(amplifyConfig, { ssr: true });
//cognitoUserPoolsTokenProvider.setKeyValueStorage(new CookieStorage(cookieStorageConfig));

if (process.env.NODE_ENV == 'production')
  datadogRum.init({
    applicationId: '60e4af23-0265-4ccd-8b0b-eb44b8f0df01',
    clientToken: 'pube678e01f142f71e0bf16802cede0a9aa',
    site: 'datadoghq.com',
    service: 'superads',
    env: process.env.NODE_ENV,
    version: '0.5.0',
    sessionSampleRate: 100,
    sessionReplaySampleRate: 100,
    trackUserInteractions: true,
    trackResources: true,
    trackLongTasks: true,
    defaultPrivacyLevel: 'mask-user-input'
  });

export default function Providers({ children, session }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // With SSR, we usually want to set some default staleTime
            // above 0 to avoid refetching immediately on the client
            staleTime: 60 * 1000
          }
        }
      })
  );

  return (
    <AnalyticsProvider writeKey={process.env.NEXT_PUBLIC_SEGMENT_WRITE_KEY}>
      <FlagProvider>
        <QueryClientProvider client={queryClient}>
          <SessionProvider session={session}>{children}</SessionProvider>
        </QueryClientProvider>
      </FlagProvider>
    </AnalyticsProvider>
  );
}
