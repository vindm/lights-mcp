import { useMutation } from '@tanstack/react-query';
import { WorkspaceInvite } from '#/packages/workspace/types/WorkspaceInvite';
import httpClient from '#/src/libs/api/backendHttpClient';

export function useResendInvitationMutation(inviteId?: string) {
  return [
    useMutation({
      mutationFn: () => httpClient.post<WorkspaceInvite>(`/invite/${inviteId}/resend`, {})
    })
  ];
}
