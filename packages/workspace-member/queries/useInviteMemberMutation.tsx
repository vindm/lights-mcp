import { useMutation, useQueryClient } from '@tanstack/react-query';
import { WorkspaceInvite } from '#/packages/workspace/types/WorkspaceInvite';
import { getMembersQueryKey } from '#/packages/workspace-member/queries/useMembersQuery';
import httpClient from '#/src/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/context/session/hooks/useWorkspace';

export interface InviteMemberRequest {
  email: string;
  role: string;
}

export function useInviteMemberMutation(onSuccess?: (m: WorkspaceInvite) => void) {
  const workspaceId = useSessionWorkspaceId();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (req: InviteMemberRequest) =>
      httpClient.post<WorkspaceInvite>(`/invite`, { ...req, workspaceId }),
    onSuccess: (m) => {
      if (onSuccess) onSuccess(m);
      queryClient.invalidateQueries({ queryKey: getMembersQueryKey(workspaceId) });
    }
  });
}
