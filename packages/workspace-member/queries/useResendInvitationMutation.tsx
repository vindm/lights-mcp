import { useMutation } from '@tanstack/react-query';
import { WorkspaceInvite } from '#/packages/workspace/types/WorkspaceInvite';
import httpClient from '#/src/libs/api/backendHttpClient';

export const useResendInvitationMutation = (inviteId?: string) =>
  useMutation({
    mutationFn: () => httpClient.post<WorkspaceInvite>(`/invite/${inviteId}/resend`, {})
  });
