'use client';

import React, { useState } from 'react';
import { FlagProvider } from '@unleash/nextjs/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Amplify } from 'aws-amplify';
import amplifyConfig from '#/src/config/amplifyConfig';
import { SessionProvider } from '#/src/context/session/SessionContext';
import { AnalyticsProvider } from '#/src/app/analytics';

Amplify.configure({ Auth: amplifyConfig, ssr: true });

export default function Providers({ children }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <AnalyticsProvider writeKey={process.env.NEXT_PUBLIC_SEGMENT_WRITE_KEY}>
      <FlagProvider>
        <SessionProvider>
          <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
        </SessionProvider>
      </FlagProvider>
    </AnalyticsProvider>
  );
}
