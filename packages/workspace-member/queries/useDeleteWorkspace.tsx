import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getWorkspaceQueryKey } from '#/packages/workspace/queries/useWorkspaceQuery';
import { getWorkspacesQueryKey } from '#/packages/workspace/queries/useWorkspacesQuery';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { getMembersQueryKey } from '#/packages/workspace-member/queries/useMembersQuery';
import httpClient from '#/src/libs/api/backendHttpClient';

export function useDeleteWorkspaceMutation() {
  const queryClient = useQueryClient();

  return useMutation<any, any, { workspace: Workspace }>({
    mutationFn: ({ workspace }) => {
      return httpClient.del<void>(`/workspace/${workspace?.id}?delete_users=false`);
    },
    onSuccess: (data, { workspace }) => {
      queryClient.invalidateQueries({ queryKey: getMembersQueryKey(workspace.id) });
      queryClient.invalidateQueries({ queryKey: getWorkspacesQueryKey() });
      queryClient.invalidateQueries({ queryKey: getWorkspaceQueryKey(workspace.id) });

      window.location.reload();
    }
  });
}
