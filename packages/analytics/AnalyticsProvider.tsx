'use client';

import crypto from 'crypto';
import { datadogRum } from '@datadog/browser-rum';
import { AnalyticsBrowser, EventProperties } from '@segment/analytics-next';
import { FetchUserAttributesOutput } from 'aws-amplify/auth';
import cookie from 'js-cookie';
import mixpanel from 'mixpanel-browser';
import React, { createContext, useCallback, useEffect, useMemo } from 'react';
import { identifyUser } from '#/packages/analytics/hooks/useIdentifyUser';
import { AnalyticsPageListener } from '#/packages/analytics/PageListener';
import { initMixpanel } from './mixpanelClient';
import { AnalyticsClient, AuthEvent, AuthProvider } from './types';

const NO_KEY = 'NO_KEY';

export const AnalyticsContext = createContext<AnalyticsClient | undefined>(undefined);

export const AnalyticsProvider = ({
  children,
  writeKey,
  userId,
  workspaceId
}: {
  writeKey?: string;
  userId?: string;
  workspaceId?: string;
  children: React.ReactNode;
}) => {
  const client = useMemo<AnalyticsBrowser>(() => {
    return AnalyticsBrowser.load(
      { writeKey: writeKey || NO_KEY },
      { disable: writeKey === NO_KEY }
    );
  }, [writeKey]);

  const track = useCallback(
    (event: string, properties: EventProperties) => {
      if (typeof mixpanel !== 'undefined' && typeof mixpanel.track !== 'undefined') {
        mixpanel.track(event, { ...(properties || {}), $groupId: workspaceId });
      }
      return client.track(event, { ...(properties || {}), $groupId: workspaceId });
    },
    [client, workspaceId]
  );

  const analytics = useMemo<AnalyticsClient>(() => {
    return {
      ...client,

      track,

      trackExperiment: (experimentName: string, enabled: boolean) =>
        track('experiment.play', { experimentName, enabled }),

      trackAuth: (event: AuthEvent, params: { provider: AuthProvider }) => {
        track(event, {
          fbp: cookie.get('_fbp'),
          fbc: cookie.get('_fbc'),
          ...params
        });
      },

      identifyUser: async (userAttributes: FetchUserAttributesOutput) => {
        if (!userAttributes.sub) {
          return;
        }

        const user_hash = crypto
          .createHmac('sha256', 'lrE3iMWHCtWn4-ZHMQWnyT3GnCjK8yt-4CZyGdCl')
          .update(userAttributes.sub)
          .digest('hex');

        await client.identify(
          userAttributes.sub,
          {
            lastName: userAttributes.family_name,
            firstName: userAttributes.given_name,
            email: userAttributes.email
          },
          {
            integrations: {
              Intercom: {
                user_hash
              }
            }
          }
        );

        datadogRum.setUser({
          id: userAttributes.email,
          name: `${userAttributes.given_name} ${userAttributes.family_name}`,
          email: userAttributes.email
        });
      }
    } as AnalyticsClient;
  }, [track, client]);

  useEffect(() => {
    if (!userId) {
      return;
    }

    identifyUser(analytics).catch((e) => {
      if (writeKey === NO_KEY) {
        return;
      }

      if (e?.message === 'User needs to be authenticated to call this API.') {
        // eslint-disable-next-line no-console
        console.log('Not authenticated');

        return;
      } else {
        console.error(e);
      }
    });
  }, [analytics, writeKey, userId]);

  useEffect(() => {
    initMixpanel();
  }, []);

  return (
    <AnalyticsContext.Provider value={analytics}>
      {children}
      <AnalyticsPageListener analytics={analytics} workspaceId={workspaceId} />
    </AnalyticsContext.Provider>
  );
};
