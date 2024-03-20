'use client';

import React, { Suspense, useEffect } from 'react';
//import userflow from 'userflow.js';
import { datadogRum } from '@datadog/browser-rum';
import { AnalyticsBrowser } from '@segment/analytics-next';
import { usePathname, useSearchParams } from 'next/navigation';
import { fetchUserAttributes } from 'aws-amplify/auth';

const AnalyticsContext = React.createContext<
  AnalyticsBrowser & {
    trackExperiment: (experimentName: string, enabled: boolean) => void;
  }
>(undefined!);

type Props = {
  writeKey: string | undefined;
  children: React.ReactNode;
};

export const AnalyticsProvider = ({ children, writeKey }: Props) => {
  const analytics = React.useMemo(() => {
    const client = AnalyticsBrowser.load({ writeKey: writeKey || 'NO_KEY' });
    return {
      ...client,
      trackExperiment: (experimentName: string, enabled: boolean) =>
        client.track('experiment.play', { experimentName, enabled })
    };
  }, [writeKey]);

  useEffect(() => {
    (async function () {
      // set authentication header
      //userflow.init(process.env.NEXT_PUBLIC_USERFLOW_TOKEN);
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

        //userflow.identify(userAttributes.sub, {
        //  name: [userAttributes.given_name, userAttributes.family_name].join(' '),
        //  email: userAttributes.email
        //});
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
