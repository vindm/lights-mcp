import { useMutation, useQueryClient } from '@tanstack/react-query';
import { organizationWorkspaceQueryKeys } from '#/packages/api/organization';
import { getWorkspaceQueryKey } from '#/packages/workspace/queries/useWorkspaceQuery';
import { getWorkspacesQueryKey } from '#/packages/workspace/queries/useWorkspacesQuery';
import { getMembersQueryKey } from '#/packages/workspace-member/queries/useMembersQuery';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';
import { ApiQueryArgs } from '../lib/api-type-utils';

type UseJoinWorkspaceQueryArgs = ApiQueryArgs<{
  params: {
    workspaceId: string;
    organizationId: string;
  };
}>;

export const useJoinWorkspace = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ params: { workspaceId } }: UseJoinWorkspaceQueryArgs) =>
      httpClient.post(`/workspace/${workspaceId}/members`, {}),
    onSuccess: (_, { params: { organizationId } }) => {
      queryClient.invalidateQueries({
        queryKey: organizationWorkspaceQueryKeys.list(organizationId)
      });
    }
  });
};

type UseDeleteWorkspaceMemberQueryArgs = ApiQueryArgs<{ params: { memberId: string } }>;

export const useDeleteWorkspaceMember = () => {
  const queryClient = useQueryClient();
  const workspaceId = useSessionWorkspaceId();

  return useMutation({
    mutationFn: ({ params: { memberId } }: UseDeleteWorkspaceMemberQueryArgs) =>
      httpClient.del<void>(`/workspace/${workspaceId}/member/${memberId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getMembersQueryKey(workspaceId) });
      queryClient.invalidateQueries({ queryKey: getWorkspacesQueryKey() });
      queryClient.invalidateQueries({ queryKey: getWorkspaceQueryKey(workspaceId) });
    }
  });
};

type UseDeleteWorkspaceInviteQueryArgs = ApiQueryArgs<{ params: { inviteId: string } }>;

export const useDeleteWorkspaceInvite = () => {
  const queryClient = useQueryClient();
  const workspaceId = useSessionWorkspaceId();

  return useMutation({
    mutationFn: ({ params: { inviteId } }: UseDeleteWorkspaceInviteQueryArgs) =>
      httpClient.del<void>(`/invite/${inviteId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getMembersQueryKey(workspaceId) });
      queryClient.invalidateQueries({ queryKey: getWorkspacesQueryKey() });
      queryClient.invalidateQueries({ queryKey: getWorkspaceQueryKey(workspaceId) });
    }
  });
};
