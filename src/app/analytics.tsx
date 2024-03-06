'use client';

import React, { Suspense, useEffect } from 'react';
import userflow from 'userflow.js';
import { datadogRum } from '@datadog/browser-rum';
import { AnalyticsBrowser } from '@segment/analytics-next';
import { usePathname, useSearchParams } from 'next/navigation';
import { fetchUserAttributes } from 'aws-amplify/auth';

userflow.init(process.env.USERFLOW_TOKEN);
const AnalyticsContext = React.createContext<AnalyticsBrowser>(undefined!);

type Props = {
  writeKey: string | undefined;
  children: React.ReactNode;
};
export const AnalyticsProvider = ({ children, writeKey }: Props) => {
  const analytics = React.useMemo(() => {
    return AnalyticsBrowser.load({ writeKey: writeKey || 'NO_KEY' });
  }, [writeKey]);

  useEffect(() => {
    (async function () {
      // set authentication header
      try {
        const userAttributes = await fetchUserAttributes();
        analytics.identify(userAttributes.sub, {
          lastName: userAttributes.family_name,
          firstName: userAttributes.given_name,
          email: userAttributes.email
        });
        datadogRum.setUser({
          id: userAttributes.email,
          name: `${userAttributes.given_name} ${userAttributes.family_name}`,
          email: userAttributes.email
        });

        userflow.identify(userAttributes.sub, {
          name: [userAttributes.given_name, userAttributes.family_name].join(' '),
          email: userAttributes.email,
          signed_up_at: new Date().toString()
        });
      } catch (e) {
        console.log(e);
      }
    })();
  }, []);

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

  return null;
}

// Create an analytics hook that we can use with other components.
export const useAnalytics = () => {
  const result = React.useContext(AnalyticsContext);
  if (!result) {
    throw new Error('Context used outside of its Provider!');
  }
  return result;
};
