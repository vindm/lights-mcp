import { getCurrentUser } from '@aws-amplify/auth/server';
import type { DefaultError, QueryClient } from '@tanstack/react-query';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { serverFetch } from '#/src/api/serverFetch';
import { IUserInfo, getUseUserQueryKey, getUseUserQueryUrl } from '#/src/queries/useUserQuery';
import { runWithAmplifyServerContext } from '#/src/utils/amplifyServerUtils';

export const userSidCookieName = 'connect.sid';
export const generateUserSid = () => `${Math.floor(Math.random() * 1_000_000_000)}`;
export const getUserSid = async () => cookies().get(userSidCookieName)?.value;

export const getUserId = async () => {
  try {
    const res = await getUserData();

    return res.userId;
  } catch (e) {
    return getUserSid();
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

export async function getSessionUser(queryClient: QueryClient) {
  let res: any[];

  try {
    res = await Promise.all([
      queryClient.fetchQuery<IUserInfo, DefaultError, IUserInfo, string[]>({
        queryKey: getUseUserQueryKey(),
        queryFn: () => serverFetch(getUseUserQueryUrl())
      })
    ]);
  } catch (e) {
    console.error('[ERROR] Failed to fetch server session data', e);
    res = [];
  }

  const [sessionUser] = res as [IUserInfo | null | undefined];

  return sessionUser;
}
