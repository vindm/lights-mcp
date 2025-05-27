import type { DefaultError, QueryClient } from '@tanstack/react-query';
import {
  IUserInfo,
  getUseUserQueryKey,
  getUseUserQueryUrl
} from '#/packages/user/queries/useUserQuery';
import { serverFetch } from '#/src/libs/api/serverFetch';

export const fetchSessionUser = async (
  queryClient: QueryClient,
  opts?: { mandatory?: boolean; fetchOpts?: { pure?: boolean } }
) => {
  let sessionUser: IUserInfo | null;
  const { mandatory = false, fetchOpts } = opts || {};

  try {
    sessionUser = await queryClient.fetchQuery<IUserInfo, DefaultError, IUserInfo, string[]>({
      queryKey: getUseUserQueryKey(),
      queryFn: () => serverFetch(getUseUserQueryUrl(), fetchOpts),
      retry: 3
    });
  } catch (e) {
    console.error('[ERROR] Failed to fetch server session data', e);
    if (mandatory) {
      throw e;
    }
    sessionUser = null;
  }

  return sessionUser;
};
