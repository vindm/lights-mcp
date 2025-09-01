import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import {
  getAdAccountsQueryKey,
  getAdAccountsQueryUrl,
  getWorkspaceQueryKey
} from '#/packages/workspace/queries/useWorkspaceQuery';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export function useDeleteAdAccountsMutation() {
  const workspaceId = useSessionWorkspaceId();

  const queryClient = useQueryClient();

  if (!workspaceId) {
    throw new Error('Workspace ID is required');
  }

  return useMutation({
    mutationFn: (adsAccount: AdsAccount): Promise<null> => {
      return httpClient.post(`${getAdAccountsQueryUrl(workspaceId)}/remove`, {
        ids: [adsAccount.id]
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getAdAccountsQueryKey(workspaceId) });
      queryClient.invalidateQueries({ queryKey: getWorkspaceQueryKey(workspaceId) });
    }
  });
}
