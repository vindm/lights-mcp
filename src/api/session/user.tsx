import { getCurrentUser } from '@aws-amplify/auth/server';
import type { DefaultError, QueryClient } from '@tanstack/react-query';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  IUserInfo,
  getUseUserQueryKey,
  getUseUserQueryUrl
} from '#/packages/user/queries/useUserQuery';
import { serverFetch } from '#/src/api/serverFetch';
import { runWithAmplifyServerContext } from '#/src/libs/amplify/amplifyServerUtils';
import { getQueryClient } from '#/src/libs/queryClient/getQueryClient';

export const userSidCookieName = 'connect.sid';
export const generateUserSid = () => `${Math.floor(Math.random() * 1_000_000_000)}`;
export const getUserSid = async () => (await cookies()).get(userSidCookieName)?.value;

export const getUserId = async () => {
  try {
    const res = await getUserData();

    return res.userId;
  } catch (e) {
    return getUserSid();
  }
};

export const getUserCreatedAt = async () => {
  const queryClient = getQueryClient();

  try {
    const res = await getSessionUser(queryClient, { expected: true });
    return res?.user.createdAt;
  } catch (e) {
    return null;
  }
};

export async function getUserData() {
  return runWithAmplifyServerContext({
    nextServerContext: { cookies },
    operation: (contextSpec) => getCurrentUser(contextSpec)
  });
}

export async function checkUserAuth(opts?: { onError: (err: any) => any }) {
  try {
    // throw new Error('not logged in');
    await getUserData();
  } catch (error: any) {
    const { onError = () => redirect('/login') } = opts || {};

    console.error(error);

    return onError?.(error);
  }
}

export async function getSessionUser(
  queryClient: QueryClient,
  opts?: { mandatory?: boolean; expected?: boolean; fetchOpts?: { pure?: boolean } }
) {
  let sessionUser: IUserInfo | null;
  const { mandatory = false, expected = false, fetchOpts } = opts || {};

  try {
    sessionUser = await queryClient.fetchQuery<IUserInfo, DefaultError, IUserInfo, string[]>({
      queryKey: getUseUserQueryKey(),
      queryFn: () => serverFetch(getUseUserQueryUrl(), fetchOpts),
      retry: 3
    });
  } catch (e) {
    if (!expected) {
      console.error('[ERROR] Failed to fetch server session data', e);
      if (mandatory) {
        throw e;
      }
    }
    sessionUser = null;
  }

  return sessionUser;
}
