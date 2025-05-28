import type { DefaultError, QueryClient } from '@tanstack/react-query';
import {
  WorkspacesQueryKey,
  getWorkspacesQueryKey,
  getWorkspacesQueryUrl
} from '#/packages/workspace/queries/useWorkspacesQuery';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import { serverFetch } from '#/src/libs/api/serverFetch';

type SessionWorkspacesRequestType = Workspace[] | undefined;
type SessionWorkspacesResponse = {
  data: Workspace[] | undefined;
  error: Error | undefined;
  isError: boolean;
  isUnauthorized: boolean;
};

export async function fetchSessionWorkspaces(
  queryClient: QueryClient,
  opts?: { mandatory?: boolean }
): Promise<SessionWorkspacesResponse> {
  const { mandatory = false } = opts || {};
  let result: SessionWorkspacesResponse = {
    data: undefined,
    error: undefined,
    isError: true,
    isUnauthorized: false
  };
  let unauthorized = false;
  let response = null;
  let err = null;

  try {
    response = await queryClient.fetchQuery<
      SessionWorkspacesRequestType,
      DefaultError,
      SessionWorkspacesRequestType,
      WorkspacesQueryKey
    >({
      queryKey: getWorkspacesQueryKey(),
      queryFn: () =>
        serverFetch(getWorkspacesQueryUrl(), {
          onError: (response?: any) => {
            unauthorized || (unauthorized = response.status === 401);
            console.error('workspaces data err', response);
            throw response.error;
          }
        }),
      retry: 3
    });
  } catch (e) {
    console.error('[ERROR] Failed to fetch server session data', e);
    response = null;
    err = e;
  }

  if (response) {
    result = {
      data: response,
      error: undefined,
      isError: false,
      isUnauthorized: unauthorized
    };
  } else {
    if (mandatory) {
      throw err || new Error('[ERROR] Empty response for server session data');
    } else {
      console.error('[ERROR] Empty response for server session data');

      result = {
        data: undefined,
        error: err,
        isError: true,
        isUnauthorized: false
      };
    }
  }

  return result;
}
