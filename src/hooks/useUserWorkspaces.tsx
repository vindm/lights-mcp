import { useMemo } from 'react';
import { useWorkspaceUserMember } from '#/src/hooks/useWorkspaceUserMember';
import { usePendingWorkspacesQuery, useWorkspacesQuery } from '#/src/queries/useWorkspacesQuery';
import { Workspace } from '#/src/types/Workspace';
import { WorkspaceInvite } from '#/src/types/workspaceInvite';

export const useUserWorkspaces = () => {
  const workspacesQuery = useWorkspacesQuery({});
  const pendingWorkspacesQuery = usePendingWorkspacesQuery({});

  const workspaces = useMemo<
    Array<{ workspace: Workspace; workspaceInvite?: WorkspaceInvite }>
  >(() => {
    return workspacesQuery.isSuccess && pendingWorkspacesQuery.data
      ? [
          ...(pendingWorkspacesQuery.data?.map((workspaceInvite: WorkspaceInvite) => ({
            workspace: workspaceInvite.workspace,
            workspaceInvite
          })) || []),
          ...(workspacesQuery.data?.map((workspace) =>
            pendingWorkspacesQuery.data?.find(
              (workspaceInvite: WorkspaceInvite) => workspaceInvite.workspace.id === workspace.id
            )
              ? null
              : { workspace }
          ) || [])
        ].filter(Boolean)
      : [];
  }, [
    workspacesQuery.data,
    workspacesQuery.isSuccess,
    pendingWorkspacesQuery.isLoading,
    pendingWorkspacesQuery.data
  ]);

  console.log({
    workspaces
  });

  return {
    workspaces,
    isLoading: workspacesQuery.isLoading || pendingWorkspacesQuery.isLoading,
    workspacesQuery,
    pendingWorkspacesQuery
  };
};
