import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getWorkspacesQueryKey } from '#/packages/workspace/queries/useWorkspacesQuery';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { getMembersQueryKey } from '#/packages/workspace-member/queries/useMembersQuery';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

export enum AcceptInviteResponseStatus {
  ACCEPTED = 'ACCEPTED',
  ALREADY_ACCEPTED = 'ALREADY_ACCEPTED',
  INVITE_NOT_FOUND = 'INVITE_NOT_FOUND',
  ACCEPTED_BY_ANOTHER_USER = 'ACCEPTED_BY_ANOTHER_USER'
}

export interface AcceptInviteResponse {
  status: AcceptInviteResponseStatus;
  workspace: Workspace;
}

export function useAcceptInviteMutation() {
  const [workspace, setWorkspace] = useWorkspace();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (uuid: string) =>
      httpClient.post<AcceptInviteResponse>(`/invite/${uuid}/accept`, {}).then((r) => {
        setWorkspace(r.workspace);
        return r;
      }),
    onSuccess: (r) => {
      queryClient.invalidateQueries({ queryKey: getWorkspacesQueryKey() });
      queryClient.invalidateQueries({ queryKey: getMembersQueryKey(workspace?.id) });
      return r;
    }
  });
}
