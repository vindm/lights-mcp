import type { DefaultError, QueryClient } from '@tanstack/react-query';
import { cookies } from 'next/headers';
import { serverFetch } from '#/src/api/serverFetch';
import {
  WorkspaceQueryKey,
  getWorkspaceQueryKey,
  getWorkspaceQueryUrl
} from '#/src/queries/useWorkspaceQuery';
import {
  WorkspacesQueryKey,
  getWorkspacesQueryKey,
  getWorkspacesQueryUrl
} from '#/src/queries/useWorkspacesQuery';
import type { Workspace } from '#/src/types/Workspace';

const workspaceIdCookieName = 'workspaceId';

export async function getSessionWorkspaceId(): Promise<string | undefined> {
  return cookies().get(workspaceIdCookieName)?.value;
}

export async function getSessionWorkspace(queryClient: QueryClient) {
  const workspaceId = await getSessionWorkspaceId();

  let res: any[];

  console.log('getSessionWorkspace before');
  console.dir(
    queryClient
      .getQueryCache()
      .getAll()
      .map((o) => [o.state.status, o])
  );

  try {
    // fetchQuery throws errors (as opposed to prefetchQuery, which does not)
    res = await Promise.all([
      workspaceId &&
        // workspace data
        queryClient.fetchQuery<Workspace, DefaultError, Workspace, WorkspaceQueryKey>({
          queryKey: getWorkspaceQueryKey(workspaceId),
          queryFn: ({ queryKey }) => serverFetch(getWorkspaceQueryUrl(workspaceId))
        }),
      // workspaces data
      queryClient.fetchQuery<Workspace[], DefaultError, Workspace[], WorkspacesQueryKey>({
        queryKey: getWorkspacesQueryKey(),
        queryFn: () => serverFetch(getWorkspacesQueryUrl())
      })
    ]);
  } catch (e) {
    console.error('[ERROR] Failed to fetch server session data');
    res = [];
  }

  console.log('getSessionWorkspace after');
  console.dir(
    queryClient
      .getQueryCache()
      .getAll()
      .map((o) => [o.state.status, o])
  );

  const [workspace, workspaces] = res as [
    Workspace | null | undefined,
    Workspace[] | null | undefined
  ];

  return {
    workspace,
    workspaces
  };
}
