import { useMemo } from 'react';
import { usePendingWorkspacesQuery } from '#/packages/workspace/queries/usePendingWorkspacesQuery';
import { useWorkspacesQuery } from '#/packages/workspace/queries/useWorkspacesQuery';
import { WorkspaceWithMembers } from '#/packages/workspace/types/Workspace';
import { WorkspaceInvite } from '#/packages/workspace/types/WorkspaceInvite';

export const useUserWorkspaces = (opts?: { enabled?: boolean }) => {
  const workspacesQuery = useWorkspacesQuery({
    enabled: opts?.enabled
  });
  const pendingWorkspacesQuery = usePendingWorkspacesQuery({
    enabled: opts?.enabled
  });

  const workspaces = useMemo<
    Array<{ workspace: WorkspaceWithMembers; workspaceInvite?: WorkspaceInvite }>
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

  return {
    workspaces,
    isLoading: workspacesQuery.isLoading || pendingWorkspacesQuery.isLoading,
    workspacesQuery,
    pendingWorkspacesQuery
  };
};
