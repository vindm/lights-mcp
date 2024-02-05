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
import { ResponseCookies } from 'next/dist/compiled/@edge-runtime/cookies';

const workspaceIdCookieName = 'workspaceId';

export async function getWorkspaceId(): Promise<string | undefined> {
  return cookies().get(workspaceIdCookieName)?.value;
}

export async function setWorkspaceId(workspaceId: string): Promise<ResponseCookies> {
  return workspaceId
    ? cookies().set(workspaceIdCookieName, workspaceId)
    : cookies().delete(workspaceIdCookieName);
}

export async function getServerSession(queryClient: QueryClient) {
  const workspaceId = await getWorkspaceId();

  let res: any[];

  try {
    res = await Promise.all([
      workspaceId &&
        queryClient.fetchQuery<Workspace, DefaultError, Workspace, WorkspaceQueryKey>({
          queryKey: getWorkspaceQueryKey(workspaceId),
          queryFn: ({ queryKey }) => serverFetch(getWorkspaceQueryUrl(queryKey[1]))
        }),
      await queryClient.fetchQuery<Workspace[], DefaultError, Workspace[], WorkspacesQueryKey>({
        queryKey: getWorkspacesQueryKey(),
        queryFn: () => serverFetch(getWorkspacesQueryUrl())
      })
    ]);
  } catch (e) {
    res = [];
  }

  const [initialWorkspace, workspaces] = res;

  let workspace = initialWorkspace as Workspace | null | undefined;

  if (!workspace && workspaces?.length === 1) {
    workspace = workspaces[0];

    if (workspace) {
      // Commenting out: https://github.com/vercel/next.js/discussions/49843
      // Not allowed to modify cookie in server components, and not possible to invoke server actions for server component
      // setWorkspaceId(workspace.id);
      await queryClient.setQueryData(getWorkspaceQueryKey(workspace.id), workspace);
    }
  }

  return {
    workspace,
    workspaces
  };
}
