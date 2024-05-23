'use client';

//import userflow from 'userflow.js';
import { datadogRum } from '@datadog/browser-rum';
import { AnalyticsBrowser } from '@segment/analytics-next';
import { useFlag } from '@unleash/nextjs';
import { FetchUserAttributesOutput, fetchUserAttributes } from 'aws-amplify/auth';
import cookie from 'js-cookie';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { Suspense, createContext, useContext, useEffect, useMemo } from 'react';
import { SessionContext } from '#/src/context/session/SessionContext';

const AnalyticsContext = createContext<
  AnalyticsBrowser & {
    trackExperiment: (experimentName: string, enabled: boolean) => void;
    trackAuth: (event: AuthEvent, params: Record<string, any>) => void;
    identifyUser: (userAttributes: FetchUserAttributesOutput) => void;
  }
>(undefined!);

type Props = {
  writeKey: string | undefined;
  children: React.ReactNode;
};

export const AnalyticsProvider = ({ children, writeKey }: Props) => {
  const { workspaceId } = useContext(SessionContext);
  const analyticsClient = useMemo(() => {
    return AnalyticsBrowser.load({ writeKey: writeKey || 'NO_KEY' });
  }, [writeKey]);
  const analytics = useMemo(() => {
    const client = AnalyticsBrowser.load({ writeKey: writeKey || 'NO_KEY' });

    return {
      ...client,
      track: (event: string, properties: any) => {
        client.track(event, { ...properties, $groupId: workspaceId });
      },

      trackExperiment: (experimentName: string, enabled: boolean) =>
        client.track('experiment.play', { experimentName, enabled, $groupId: workspaceId }),

      trackAuth: (
        event: AuthEvent,
        params: {
          provider: AuthProvider;
        }
      ) =>
        client.track(
          event,
          {
            fbp: cookie.get('_fbp'),
            fbc: cookie.get('_fbc'),
            ...params
          },
          { groupId: workspaceId }
        ),

      identifyUser: async (userAttributes: FetchUserAttributesOutput) => {
        if (!userAttributes.sub) {
          return;
        }

        await client.identify(userAttributes.sub, {
          lastName: userAttributes.family_name,
          firstName: userAttributes.given_name,
          email: userAttributes.email
        });
        await datadogRum.setUser({
          id: userAttributes.email,
          name: `${userAttributes.given_name} ${userAttributes.family_name}`,
          email: userAttributes.email
        });
      }
    };
  }, [analyticsClient, workspaceId]);

  useEffect(() => {
    (async function () {
      // set authentication header
      //userflow.init(process.env.NEXT_PUBLIC_USERFLOW_TOKEN);
      try {
        const userAttributes = await fetchUserAttributes();

        await analytics.identifyUser(userAttributes);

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
        <AnalyticsPageListener analytics={analytics} workspaceId={workspaceId} />
      </Suspense>
      {children}
    </AnalyticsContext.Provider>
  );
};

function AnalyticsPageListener(props: { analytics: AnalyticsBrowser; workspaceId: string | null }) {
  const analytics = props.analytics;
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    analytics?.page('Superads app', 'Page', {
      $groupId: props.workspaceId
    });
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

export enum AuthEvent {
  SIGNUP = 'signup',
  LOGIN = 'login'
}

export enum AuthProvider {
  EMAIL = 'email',
  GOOGLE = 'google',
  FACEBOOK = 'facebook'
}

export const useIdentifyUser = () => {
  const analytics = useAnalytics();

  return async () => {
    try {
      const userAttributes = await fetchUserAttributes();

      await analytics.identifyUser(userAttributes);
    } catch (e) {
      console.error('User identification failed', e);
      throw e;
    }
  };
};

export const useTrackUserAuth = () => {
  const analytics = useAnalytics();

  return async (params: Record<string, any>) => {
    try {
      const resp = await fetch('/api/user/me', { method: 'PUT' });

      const authData = await resp.json();
      const authEvent = authData.isNewUser ? AuthEvent.SIGNUP : AuthEvent.LOGIN;

      await analytics.trackAuth(authEvent, params);
    } catch (e) {
      console.error('User authentication failed', e);
      throw e;
    }
  };
};

export const useFlagWithAnalytics = (flagName: string) => {
  const analytics = useAnalytics();

  const flag = useFlag(flagName);

  useEffect(() => {
    analytics.trackExperiment(flagName, flag);
  }, [flag]);

  return flag;
};
