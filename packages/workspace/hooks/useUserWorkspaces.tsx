import { useMemo } from 'react';
import { OrganizationWorkspace } from '#/packages/api/organization';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';
import { usePendingWorkspacesQuery } from '#/packages/workspace/queries/usePendingWorkspacesQuery';
import { useWorkspacesQuery } from '#/packages/workspace/queries/useWorkspacesQuery';
import { WorkspaceWithMembers } from '#/packages/workspace/types/Workspace';
import { WorkspaceInvite } from '#/packages/workspace/types/WorkspaceInvite';
import { transformToOrganizationWorkspace } from '../../api/lib/transform-to-organization-workspace.helper';

/**
 * @deprecated Moving and post-organization release, use the useReadOrganizationWorkspacesQuery hook instead
 */
export const useUserWorkspaces = (opts?: { enabled?: boolean }) => {
  const workspacesQuery = useWorkspacesQuery({
    enabled: opts?.enabled,
    select: (data: WorkspaceWithMembers[]) => data // Get the raw response before useWorkspacesQuery's internal transformation
  });
  const pendingWorkspacesQuery = usePendingWorkspacesQuery({
    enabled: opts?.enabled
  });
  const userQuery = useUserQuery();

  // using OrganizationWorkspace as the type here while we're still supporting both legacy (no-org) and new (with-org) workspace types
  const workspaces = useMemo<OrganizationWorkspace[]>(() => {
    if (
      !workspacesQuery.isSuccess ||
      !pendingWorkspacesQuery.data ||
      !userQuery.data ||
      !userQuery.data.user
    ) {
      return [];
    }

    const pendingInvites = pendingWorkspacesQuery.data;
    const activeWorkspaces = workspacesQuery.data as WorkspaceWithMembers[];
    const user = userQuery.data.user;

    // Map pending invites to include both workspace and invite data
    const workspacesWithPendingInvites = pendingInvites.map((workspaceInvite) => ({
      workspace: workspaceInvite.workspace,
      workspaceInvite
    }));

    // Map active workspaces, excluding those that have pending invites
    const workspacesWithoutPendingInvites = activeWorkspaces
      .map((workspace) => {
        const hasPendingInvite = pendingInvites.some(
          (workspaceInvite) => workspaceInvite.workspace.id === workspace.id
        );
        return hasPendingInvite ? null : { workspace };
      })
      .filter((item): item is { workspace: WorkspaceWithMembers } => item !== null);

    // Combine: pending invites first, then active workspaces without invites
    const combinedWorkspaces = [
      ...workspacesWithPendingInvites,
      ...workspacesWithoutPendingInvites
    ];

    return combinedWorkspaces.map((item) => {
      const { workspace } = item;
      const workspaceInvite =
        'workspaceInvite' in item ? (item.workspaceInvite as WorkspaceInvite) : undefined;

      // transforming the workspace to the OrganizationWorkspace type so that we deal with a unified data structure across components
      return transformToOrganizationWorkspace({
        workspace,
        workspaceInvite,
        user
      });
    });
  }, [
    workspacesQuery.isSuccess,
    workspacesQuery.data,
    pendingWorkspacesQuery.data,
    userQuery.data
  ]);

  return {
    workspaces,
    isLoading: workspacesQuery.isLoading || pendingWorkspacesQuery.isLoading || userQuery.isLoading
  };
};
