import { useMutation, useQueryClient } from '@tanstack/react-query';
import { WorkspaceInvite } from '#/packages/workspace/types/WorkspaceInvite';
import { getMembersQueryKey } from '#/packages/workspace-member/queries/useMembersQuery';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export interface InviteMemberRequest {
  email: string;
}

export function useInviteMemberMutation({
  onSuccess,
  onError,
  onSettled
}: {
  onSuccess?: (m: WorkspaceInvite) => void;
  onError?: (error: any) => void;
  onSettled?: () => void;
}) {
  const workspaceId = useSessionWorkspaceId();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (req: InviteMemberRequest) =>
      httpClient.post<WorkspaceInvite>(`/invite`, { ...req, workspaceId }),
    onSuccess: (m) => {
      if (onSuccess) onSuccess(m);
      queryClient.invalidateQueries({ queryKey: getMembersQueryKey(workspaceId) });
    },
    onError: (error) => {
      if (onError) onError(error);
    },
    onSettled: () => {
      if (onSettled) onSettled();
    }
  });
}
