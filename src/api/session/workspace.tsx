import type { DefaultError, QueryClient } from '@tanstack/react-query';
import { cookies } from 'next/headers';
import {
  WorkspaceQueryKey,
  getWorkspaceQueryKey,
  getWorkspaceQueryUrl
} from '#/packages/workspace/queries/useWorkspaceQuery';
import {
  WorkspacesQueryKey,
  getWorkspacesQueryKey,
  getWorkspacesQueryUrl
} from '#/packages/workspace/queries/useWorkspacesQuery';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import { serverFetch } from '#/src/api/serverFetch';
import { getQueryClient } from '#/src/libs/queryClient/getQueryClient';

const workspaceIdCookieName = 'workspaceId';

export async function getSessionWorkspaceId(): Promise<string | undefined> {
  return (await cookies()).get(workspaceIdCookieName)?.value;
}

export async function getSessionWorkspaceCreatedAt(): Promise<number | undefined> {
  const queryClient = getQueryClient();
  const { data: workspace, isUnauthorized } = await getSessionWorkspace(queryClient, {
    mandatory: true
  });

  if (workspace && workspace.createdAt && !isUnauthorized) {
    return workspace.createdAt;
  }

  return undefined;
}

type SessionWorkspaceResponseType = Workspace | undefined;
type SessionWorkspaceResponse = {
  data: Workspace | undefined;
  error: Error | undefined;
  isError: boolean;
  isUnauthorized: boolean;
};
export async function getSessionWorkspace(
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

type SessionWorkspacesRequestType = Workspace[] | undefined;
type SessionWorkspacesResponse = {
  data: Workspace[] | undefined;
  error: Error | undefined;
  isError: boolean;
  isUnauthorized: boolean;
};
export async function getSessionWorkspaces(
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
