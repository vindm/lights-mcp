'use client';

import { EventProperties } from '@segment/analytics-next';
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

  return async (params: EventProperties) => {
    try {
      const authData = await mutateAsync();

      const authEvent = authData.isNewUser ? AuthEvent.SIGNUP : AuthEvent.LOGIN;
      await analytics.trackAuth(authEvent, params);

      if (typeof tolt_referral === 'string') {
        tolt.signup(authData.user.email);
      }

      setWorkspace(null);
      setUser(authData);

      return authData;
    } catch (err) {
      console.error('useTrackUserAuth: User authentication failed', err);
      throw err;
    }
  };
};
