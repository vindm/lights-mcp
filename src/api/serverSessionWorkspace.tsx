'use server';

import { cookies } from 'next/headers';
import type { DefaultError, QueryClient } from '@tanstack/react-query';
import type { Workspace } from '#/src/types/Workspace';
import { serverFetch } from '#/src/api/serverFetch';
import {
  getWorkspaceQueryKey,
  getWorkspaceQueryUrl,
  WorkspaceQueryKey
} from '#/src/queries/useWorkspaceQuery';
import {
  getWorkspacesQueryKey,
  getWorkspacesQueryUrl,
  WorkspacesQueryKey
} from '#/src/queries/useWorkspacesQuery';

const workspaceIdCookieName = 'workspaceId';

export async function getWorkspaceId(): Promise<string | undefined> {
  return cookies().get(workspaceIdCookieName)?.value;
}

export async function getServerSessionWorkspace(queryClient: QueryClient) {
  const workspaceId = await getWorkspaceId();

  let res: any[];

  try {
    // fetchQuery throws errors (as opposed to prefetchQuery, which does not)
    res = await Promise.all([
      workspaceId &&
        queryClient.fetchQuery<Workspace, DefaultError, Workspace, WorkspaceQueryKey>({
          queryKey: getWorkspaceQueryKey(workspaceId),
          queryFn: ({ queryKey }) =>
            serverFetch(getWorkspaceQueryUrl(queryKey[1]), {
              init: { next: { revalidate: 60 * 15 } }
            })
        }),
      await queryClient.fetchQuery<Workspace[], DefaultError, Workspace[], WorkspacesQueryKey>({
        queryKey: getWorkspacesQueryKey(),
        queryFn: () =>
          serverFetch(getWorkspacesQueryUrl(), {
            init: { next: { revalidate: 60 * 60 } }
          })
      })
    ]);
  } catch (e) {
    console.error('[ERROR] Failed to fetch server session data');
    res = [];
  }

  const [workspace, workspaces] = res as [
    Workspace | null | undefined,
    Workspace[] | null | undefined
  ];

  return {
    workspace,
    workspaces
  };
}
