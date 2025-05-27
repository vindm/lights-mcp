import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getWorkspaceQueryKey } from '#/packages/workspace/queries/useWorkspaceQuery';
import { getWorkspacesQueryKey } from '#/packages/workspace/queries/useWorkspacesQuery';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { getMembersQueryKey } from '#/packages/workspace-member/queries/useMembersQuery';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export function useDeleteInvitationOrMemberMutation() {
  const currentWorkspaceId = useSessionWorkspaceId();
  const queryClient = useQueryClient();

  return useMutation<any, any, { workspace: Workspace; workspaceMember: WorkspaceMember }>({
    mutationFn: (params) => {
      const { workspace, workspaceMember: member } = params;

      if (member?.inviteId) {
        return httpClient.del<void>(`/invite/${member.inviteId}`);
      } else {
        return httpClient.del<void>(
          `/workspace/${workspace?.id || currentWorkspaceId}/member/${member.memberId}`
        );
      }
    },
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: getMembersQueryKey(variables.workspace!.id) });
      queryClient.invalidateQueries({ queryKey: getWorkspacesQueryKey() });
      queryClient.invalidateQueries({ queryKey: getWorkspaceQueryKey(variables.workspace!.id) });
    }
  });
}
