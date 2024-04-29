import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import httpClient from '#/src/api/backendHttpClient';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { getAdAccountsQueryKey } from '#/src/queries/useAdAccountsQuery';
import { getMembersQueryKey } from '#/src/queries/useMembersQuery';
import { getWorkspaceQueryKey } from '#/src/queries/useWorkspaceQuery';
import { getWorkspacesQueryKey } from '#/src/queries/useWorkspacesQuery';
import { Workspace } from '#/src/types/Workspace';
import { WorkspaceInvite } from '#/src/types/workspaceInvite';
import { WorkspaceMember } from '#/src/types/WorkspaceMember';
import { defaultAxiosRetry } from '#/src/utils/defaultAxiosRetry';

export interface InviteMemberRequest {
  email: string;
  role: string;
}

export function useInviteMember(onSuccess?: (m: WorkspaceInvite) => void) {
  const workspace = useWorkspace()[0];
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (req: InviteMemberRequest) =>
      httpClient.post<WorkspaceInvite>(`/invite`, { ...req, workspaceId: workspace?.id }),
    onSuccess: (m) => {
      if (onSuccess) onSuccess(m);
      queryClient.invalidateQueries({ queryKey: ['getMembers', workspace!.id] });
    }
  });
}

export function useResendInvitation(inviteId?: string) {
  return [
    useMutation({
      mutationFn: () => httpClient.post<WorkspaceInvite>(`/invite/${inviteId}/resend`, {})
    })
  ];
}

export function useDeleteInvitationOrMember() {
  const currentWorkspace = useWorkspace()[0]!;
  const queryClient = useQueryClient();

  return useMutation<any, any, { workspace: Workspace; workspaceMember: WorkspaceMember }>({
    mutationFn: (params) => {
      const { workspace = currentWorkspace, workspaceMember: member } = params;

      if (member?.inviteId) {
        return httpClient.del<void>(`/invite/${member.inviteId}`);
      } else {
        return httpClient.del<void>(`/workspace/${workspace.id}/member/${member.memberId}`);
      }
    },
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: ['getMembers', variables.workspace!.id] });
      queryClient.invalidateQueries({ queryKey: getWorkspacesQueryKey() });
      queryClient.invalidateQueries({ queryKey: getWorkspaceQueryKey(variables.workspace!.id) });
    }
  });
}

export function useGetInvite(uuid: string) {
  return useQuery({
    queryFn: () => httpClient.get<WorkspaceInvite>(`/invite/${uuid}`),
    queryKey: ['invite', uuid],
    retry: defaultAxiosRetry
  });
}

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

export function useAcceptInvite() {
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
