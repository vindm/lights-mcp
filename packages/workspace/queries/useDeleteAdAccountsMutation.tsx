import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getAdAccountsQueryKey,
  getAdAccountsQueryUrl,
  getWorkspaceQueryKey
} from '#/packages/workspace/queries/useWorkspaceQuery';
import { WorkspaceAdAccountRequest } from '#/packages/workspace/types/WorkspaceAdAccountRequest';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export function useDeleteAdAccountsMutation() {
  const workspaceId = useSessionWorkspaceId();

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (adsAccount: WorkspaceAdAccountRequest): Promise<Array<any>> => {
      return httpClient.post(`${getAdAccountsQueryUrl(workspaceId)}/remove`, {
        ids: [adsAccount.id]
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getAdAccountsQueryKey(workspaceId!) });
      queryClient.invalidateQueries({ queryKey: getWorkspaceQueryKey(workspaceId!) });
    }
  });
}
