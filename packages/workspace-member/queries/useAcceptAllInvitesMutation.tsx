import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getWorkspacesQueryKey } from '#/packages/workspace/queries/useWorkspacesQuery';
import { getMembersQueryKey } from '#/packages/workspace-member/queries/useMembersQuery';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

export function useAcceptAllInvitesMutation() {
  const [workspace] = useWorkspace();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => httpClient.post<void>(`/invite/accept`, {}),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: getWorkspacesQueryKey() });
      await queryClient.invalidateQueries({ queryKey: getMembersQueryKey(workspace?.id) });
    }
  });
}
