'use client';

import { EventProperties } from '@segment/analytics-next';
import { useCallback } from 'react';
import { AuthEvent, useAnalytics } from '#/packages/analytics';
import { useSetUserMutation } from '#/packages/user/queries/useUserQuery';
import { useUser } from '#/src/libs/session/user/useUser';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

declare const tolt_referral: string | undefined;
declare const tolt: any | undefined;

export const useTrackUserAuth = () => {
  const analytics = useAnalytics();
  const { mutateAsync } = useSetUserMutation();

  const setUser = useUser()[1];
  const setWorkspace = useWorkspace()[1];

  return useCallback(
    async (params: EventProperties, opts?: { redirectTo?: string; setCookies?: string }) => {
      try {
        const authData = await mutateAsync();

        const authEvent = authData.isNewUser ? AuthEvent.SIGNUP : AuthEvent.LOGIN;
        await analytics.trackAuth(authEvent, params);

        if (typeof tolt_referral === 'string') {
          tolt.signup(authData.user.email);
        }

        if (typeof window.gr === 'function') {
          window.gr('track', 'conversion', { email: authData.user.email });
        }

        setWorkspace(null);
        setUser(authData, opts);

        return authData;
      } catch (err) {
        console.error('useTrackUserAuth: User authentication failed', err);
        throw err;
      }
    },
    [analytics, setWorkspace, setUser, mutateAsync]
  );
};
