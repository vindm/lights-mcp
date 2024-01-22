'use client';

import React, { Suspense, useEffect } from 'react';
import { AnalyticsBrowser } from '@segment/analytics-next';
import { usePathname, useSearchParams } from 'next/navigation';

const AnalyticsContext = React.createContext<AnalyticsBrowser>(undefined!);

type Props = {
  writeKey: string | undefined;
  children: React.ReactNode;
};
export const AnalyticsProvider = ({ children, writeKey }: Props) => {
  const analytics = React.useMemo(() => {
    return AnalyticsBrowser.load({ writeKey: writeKey || 'NO_KEY' });
  }, [writeKey]);

  return (
    <AnalyticsContext.Provider value={analytics}>
      <Suspense>
        <AnalyticsPageListener analytics={analytics} />
      </Suspense>
      {children}
    </AnalyticsContext.Provider>
  );
};

function AnalyticsPageListener(props: { analytics: AnalyticsBrowser }) {
  const analytics = props.analytics;
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    analytics?.page();
  }, [analytics, pathname, searchParams]);

  return <></>;
}

// Create an analytics hook that we can use with other components.
export const useAnalytics = () => {
  const result = React.useContext(AnalyticsContext);
  if (!result) {
    throw new Error('Context used outside of its Provider!');
  }
  return result;
};
