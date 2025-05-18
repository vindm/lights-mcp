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
import { getQueryClient } from '#/src/utils/getQueryClient';

const workspaceIdCookieName = 'workspaceId';

export async function getSessionWorkspaceId(): Promise<string | undefined> {
  return cookies().get(workspaceIdCookieName)?.value;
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

type SessionWorkspaceResponseType = { workspace: Workspace; unauthorized: boolean } | undefined;
type SessionWorkspaceResponse = {
  data: Workspace;
  error: Error | null;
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
    data: null,
    error: null,
    isError: true,
    isUnauthorized: false
  };
  let response;

  let err;

  if (!workspaceId) {
    return Promise.reject(result);
  }

  try {
    response = await queryClient.fetchQuery<
      SessionWorkspaceResponseType,
      DefaultError,
      SessionWorkspaceResponseType,
      WorkspaceQueryKey
    >({
      queryKey: getWorkspaceQueryKey(workspaceId),
      queryFn: async ({ queryKey }) => {
        let unauthorized = false;

        const workspace = await serverFetch(getWorkspaceQueryUrl(queryKey[1]), {
          onError: (response?: any) => {
            unauthorized || (unauthorized = response.status === 401);

            return null;
          }
        });

        return {
          unauthorized,
          workspace
        };
      },
      retry: 3
    });
  } catch (e) {
    console.error('[ERROR] Failed to fetch server session data', e);
    err = e;
  }

  if (response) {
    result = {
      data: response.workspace,
      error: null,
      isError: false,
      isUnauthorized: response.unauthorized
    };
  } else {
    if (mandatory) {
      throw err || new Error('[ERROR] Empty response for server session data');
    } else {
      console.error('[ERROR] Empty response for server session data');

      result = {
        data: null,
        error: err,
        isError: true,
        isUnauthorized: false
      };
    }
  }

  const { data, isUnauthorized, isError } = result;

  return result;
}

type SessionWorkspacesRequestType = { workspaces: Workspace[]; unauthorized: boolean } | undefined;
type SessionWorkspacesResponse = {
  data: Workspace[];
  error: Error | null;
  isError: boolean;
  isUnauthorized: boolean;
};
export async function getSessionWorkspaces(
  queryClient: QueryClient,
  opts?: { mandatory?: boolean }
): Promise<SessionWorkspacesResponse> {
  const { mandatory = false } = opts || {};
  let result: SessionWorkspacesResponse;
  let response;
  let err;

  try {
    response = await queryClient.fetchQuery<
      SessionWorkspacesRequestType,
      DefaultError,
      SessionWorkspacesRequestType,
      WorkspacesQueryKey
    >({
      queryKey: getWorkspacesQueryKey(),
      queryFn: async () => {
        let unauthorized = false;

        const workspaces = await serverFetch(getWorkspacesQueryUrl(), {
          onError: (response?: any) => {
            unauthorized || (unauthorized = response.status === 401);
            console.error('workspaces data err', response);

            return null;
          }
        });

        return {
          unauthorized,
          workspaces
        };
      },
      retry: 3
    });
  } catch (e) {
    console.error('[ERROR] Failed to fetch server session data', e);
    response = undefined;
    err = e;
  }

  if (response) {
    result = {
      data: response.workspaces,
      error: null,
      isError: false,
      isUnauthorized: response.unauthorized
    };
  } else {
    if (mandatory) {
      throw err || new Error('[ERROR] Empty response for server session data');
    } else {
      console.error('[ERROR] Empty response for server session data');

      result = {
        data: null,
        error: err,
        isError: true,
        isUnauthorized: false
      };
    }
  }

  const { data, isUnauthorized, isError } = result;

  return result;
}
