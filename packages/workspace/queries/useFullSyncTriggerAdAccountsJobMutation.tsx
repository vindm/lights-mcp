import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import {
  getAdAccountsQueryUrl,
  getWorkspaceQueryKey
} from '#/packages/workspace/queries/useWorkspaceQuery';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export function useFullSyncTriggerAdAccountsJobMutation() {
  const workspaceId = useSessionWorkspaceId();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (adAccount: AdsAccount): Promise<Array<any>> => {
      if (!workspaceId) {
        throw new Error('Workspace ID is required');
      }

      return httpClient.post(
        `${getAdAccountsQueryUrl(workspaceId)}/${adAccount.id}/trigger-full-sync`,
        {}
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: getWorkspaceQueryKey(workspaceId)
      });
    }
  });
}
