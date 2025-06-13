import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Workspace } from '#/packages/workspace/types/Workspace';
import backendHttpClient from '#/src/libs/api/backendHttpClient';
import { getWorkspaceQueryKey } from './useWorkspaceQuery';
import { getWorkspacesQueryKey } from './useWorkspacesQuery';

export const useWorkspaceLogoMutation = (workspaceId: string | undefined) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (file: File) => {
      if (!workspaceId) throw new Error('Workspace ID is required');

      const formData = new FormData();
      formData.append('file', file);

      return backendHttpClient.post<Workspace>(`/workspace/${workspaceId}/logo`, formData);
    },
    onSuccess: () => {
      if (workspaceId) {
        queryClient.invalidateQueries({ queryKey: getWorkspaceQueryKey(workspaceId) });
      }
      queryClient.invalidateQueries({ queryKey: getWorkspacesQueryKey() });
    }
  });
};
