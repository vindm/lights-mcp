import type { DefaultError, QueryClient } from '@tanstack/react-query';
import {
  WorkspaceQueryKey,
  getWorkspaceQueryKey,
  getWorkspaceQueryUrl
} from '#/packages/workspace/queries/useWorkspaceQuery';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import { serverFetch } from '#/src/libs/api/serverFetch';
import { getSessionWorkspaceId } from '#/src/libs/session/workspace/workspaceId';

type SessionWorkspaceResponseType = Workspace | undefined;
type SessionWorkspaceResponse = {
  data: Workspace | undefined;
  error: Error | undefined;
  isError: boolean;
  isUnauthorized: boolean;
};

export async function fetchSessionWorkspace(
  queryClient: QueryClient,
  opts?: { mandatory?: boolean }
): Promise<SessionWorkspaceResponse> {
  const workspaceId = await getSessionWorkspaceId();
  const { mandatory = false } = opts || {};

  let result: SessionWorkspaceResponse = {
    data: undefined,
    error: undefined,
    isError: true,
    isUnauthorized: false
  };
  let unauthorized = false;
  let response = undefined;
  let err = undefined;

  if (!workspaceId) {
    return result;
  }

  try {
    response = await queryClient.fetchQuery<
      SessionWorkspaceResponseType,
      DefaultError,
      SessionWorkspaceResponseType,
      WorkspaceQueryKey
    >({
      queryKey: getWorkspaceQueryKey(workspaceId),
      queryFn: async ({ queryKey }) =>
        serverFetch(getWorkspaceQueryUrl(queryKey[1]), {
          onError: (response?: any) => {
            unauthorized || (unauthorized = response.status === 401);
            console.error('workspace data err', response);
            throw response.error;
          }
        }),
      retry: 3
    });
  } catch (e) {
    console.error('[ERROR] Failed to fetch server session data', e);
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
