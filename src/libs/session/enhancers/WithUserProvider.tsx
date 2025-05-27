import type { AuthUser } from 'aws-amplify/auth';
import React from 'react';
import { fetchUserAuthData } from '#/src/libs/session/user/fetchUserAuthData';
import { getSessionUid } from '#/src/libs/session/user/sessionUid';
import { UserProvider } from '#/src/libs/session/user/UserProvider';

export const WithUserProvider = (Component: any) => async (props: any) => {
  let uid: string | undefined = undefined;
  let user: AuthUser | undefined = undefined;

  try {
    uid = await getSessionUid();

    if (uid) {
      user = await fetchUserAuthData();
    }
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('Failed to fetch user', e);
  }

  return (
    <UserProvider userId={user?.userId || (uid as AuthUser['userId'])}>
      <Component {...props} />
    </UserProvider>
  );
};
