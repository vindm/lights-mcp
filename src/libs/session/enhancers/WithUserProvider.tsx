import type { AuthUser } from 'aws-amplify/auth';
import { redirect } from 'next/navigation';
import React from 'react';
import { fetchUserAuthData } from '#/src/libs/session/user/fetchUserAuthData';
import { getSessionUid } from '#/src/libs/session/user/sessionUid';
import { UserProvider } from '#/src/libs/session/user/UserProvider';
import { Enhancer } from '#/src/utils/enhance';

export const WithUserProvider: Enhancer<{ isUserOptional?: boolean }> =
  (Component, opts) => async (props) => {
    let uid: string | undefined = undefined;
    let user: AuthUser | undefined = undefined;

    try {
      uid = await getSessionUid();

      if (uid) {
        user = await fetchUserAuthData();
      }
    } catch (e) {
      // eslint-disable-next-line no-console
      console.warn('Failed to fetch user', e);

      if (!opts?.isUserOptional) {
        console.error(
          'User must be authenticated to see this page, but its failed to fetch user',
          e
        );
        return redirect('/logout');
      }
    }

    return (
      <UserProvider userId={user?.userId || (uid as AuthUser['userId'])}>
        <Component {...props} />
      </UserProvider>
    );
  };
