import { cookies } from 'next/headers';
import type { QueryClient } from '@tanstack/react-query';
import type { Workspace } from '#/src/types/Workspace';
import { fetchApi } from '#/src/api/fetchApi';
import { getWorkspaceQueryKey, getWorkspaceQueryUrl } from '#/src/queries/useWorkspaceQuery';
import { getWorkspacesQueryKey, getWorkspacesQueryUrl } from '#/src/queries/useWorkspacesQuery';

const workspaceIdCookieName = 'workspaceId';

export const getWorkspaceId = (): string | undefined => cookies().get(workspaceIdCookieName)?.value;
export const setWorkspaceId = (workspaceId: string) =>
  workspaceId
    ? cookies().set(workspaceIdCookieName, workspaceId)
    : cookies().delete(workspaceIdCookieName);

export const getServerSession = async (queryClient: QueryClient) => {
  const workspaceId = getWorkspaceId();

  const [initialWorkspace, workspaces] = await Promise.all([
    workspaceId &&
      queryClient.fetchQuery<Workspace>({
        queryKey: getWorkspaceQueryKey(workspaceId),
        queryFn: ({ queryKey }) =>
          fetchApi(getWorkspaceQueryUrl(queryKey[1] as Workspace['id'])).then((res) => res.json())
      }),
    await queryClient.fetchQuery<Workspace[]>({
      queryKey: getWorkspacesQueryKey(),
      queryFn: () => fetchApi(getWorkspacesQueryUrl()).then((res) => res.json())
    })
  ]);

  let workspace = initialWorkspace as Workspace | null | undefined;

  if (!workspace && workspaces?.length === 1) {
    workspace = workspaces[0];

    setWorkspaceId(workspace.id);
    await queryClient.setQueryData(getWorkspaceQueryKey(workspace.id), workspace);
  }

  return {
    workspace,
    workspaces
  };
};
