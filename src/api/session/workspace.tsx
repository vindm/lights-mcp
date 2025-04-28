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
  const { workspace, unauthorized } = await getSessionWorkspace(queryClient, {
    mandatory: true
  });

  if (workspace && workspace.createdAt && !unauthorized) {
    return workspace.createdAt;
  }

  return undefined;
}

export async function getSessionWorkspace(queryClient: QueryClient, opts) {
  const workspaceId = await getSessionWorkspaceId();
  const { mandatory = false } = opts || {};

  let unauthorized: boolean;
  let res: any[];

  try {
    // fetchQuery throws errors (as opposed to prefetchQuery, which does not)
    res = await Promise.all([
      workspaceId &&
        // workspace data
        queryClient.fetchQuery<Workspace, DefaultError, Workspace, WorkspaceQueryKey>({
          queryKey: getWorkspaceQueryKey(workspaceId),
          queryFn: ({ queryKey }) =>
            serverFetch(getWorkspaceQueryUrl(queryKey[1]), {
              onError: (response?: any) => {
                unauthorized || (unauthorized = response.status === 401);

                return null;
              }
            }),
          retry: 3
        }),
      // workspaces data
      queryClient.fetchQuery<Workspace[], DefaultError, Workspace[], WorkspacesQueryKey>({
        queryKey: getWorkspacesQueryKey(),
        queryFn: () =>
          serverFetch(getWorkspacesQueryUrl(), {
            onError: (response?: any) => {
              unauthorized || (unauthorized = response.status === 401);
              console.error('workspaces data err', response);

              return null;
            }
          }),
        retry: 3
      })
    ]);
  } catch (e) {
    console.error('[ERROR] Failed to fetch server session data', e);
    res = [];

    if (mandatory) {
      throw e;
    }
  }

  const [workspace, workspaces] = res as [
    Workspace | null | undefined,
    Workspace[] | null | undefined
  ];

  return {
    workspace,
    workspaces,
    unauthorized
  };
}
