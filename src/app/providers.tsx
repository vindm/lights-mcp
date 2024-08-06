'use client';

import { datadogRum } from '@datadog/browser-rum';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { FlagProvider, type IMutableContext, type IToggle } from '@unleash/nextjs';
import { Amplify } from 'aws-amplify';
import React, { useState } from 'react';
import { ToastProvider } from '#/packages/ui';
import { AnalyticsProvider } from '#/src/app/analytics';
import amplifyConfig from '#/src/config/amplifyConfig';
import { SessionProvider, SessionProviderProps } from '#/src/context/session/SessionContext';
import { UserflowProvider } from '#/src/context/userflow';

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

export default function Providers(props: {
  children: React.ReactNode;
  session: SessionProviderProps['session'];
  flagsConfig?: {
    bootstrap: IToggle[];
    context: IMutableContext;
  };
}) {
  const { children, session, flagsConfig } = props;

  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000
          }
        }
      })
  );

  return (
    <FlagProvider config={flagsConfig}>
      <QueryClientProvider client={queryClient}>
        <SessionProvider session={session}>
          <AnalyticsProvider writeKey={process.env.NEXT_PUBLIC_SEGMENT_WRITE_KEY}>
            <UserflowProvider>
              <ToastProvider>{children}</ToastProvider>
            </UserflowProvider>
          </AnalyticsProvider>
        </SessionProvider>
      </QueryClientProvider>
    </FlagProvider>
  );
}
