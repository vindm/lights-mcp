import { useMutation, useQueryClient } from '@tanstack/react-query';
import { OrganizationWorkspace, organizationWorkspaceQueryKeys } from '#/packages/api/organization';
import { getWorkspaceQueryKey } from '#/packages/workspace/queries/useWorkspaceQuery';
import { getWorkspacesQueryKey } from '#/packages/workspace/queries/useWorkspacesQuery';
import { getMembersQueryKey } from '#/packages/workspace-member/queries/useMembersQuery';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export function useDeleteInvitationOrMemberMutation() {
  const currentWorkspaceId = useSessionWorkspaceId();
  const queryClient = useQueryClient();

  return useMutation<any, any, { workspace: OrganizationWorkspace }>({
    mutationFn: (params) => {
      const { workspace } = params;
      if (workspace?.membership?.inviteId) {
        return httpClient.del<void>(`/invite/${workspace.membership.inviteId}`);
      } else {
        return httpClient.del<void>(
          `/workspace/${workspace?.id || currentWorkspaceId}/member/${workspace.membership?.memberId}`
        );
      }
    },
    onSuccess: (_, { workspace }) => {
      queryClient.invalidateQueries({ queryKey: getMembersQueryKey(workspace?.id) });
      queryClient.invalidateQueries({ queryKey: getWorkspacesQueryKey() });
      queryClient.invalidateQueries({ queryKey: getWorkspaceQueryKey(workspace?.id) });

      if (workspace.organizationId) {
        queryClient.invalidateQueries({
          queryKey: organizationWorkspaceQueryKeys.list(workspace.organizationId)
        });
      }
    }
  });
}
