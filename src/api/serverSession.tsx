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

export const getWorkspaceId = (): string | undefined => cookies().get(workspaceIdCookieName)?.value;
export const setWorkspaceId = (workspaceId: string) =>
  workspaceId
    ? cookies().set(workspaceIdCookieName, workspaceId)
    : cookies().delete(workspaceIdCookieName);

export const getServerSession = async (queryClient: QueryClient) => {
  const workspaceId = getWorkspaceId();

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
      setWorkspaceId(workspace.id);
      await queryClient.setQueryData(getWorkspaceQueryKey(workspace.id), workspace);
    }
  }

  return {
    workspace,
    workspaces
  };
};
