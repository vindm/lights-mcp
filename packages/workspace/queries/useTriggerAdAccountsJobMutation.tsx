import { useMutation } from '@tanstack/react-query';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { getAdAccountsQueryUrl } from '#/packages/workspace/queries/useWorkspaceQuery';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export function useTriggerAdAccountsJobMutation() {
  const workspaceId = useSessionWorkspaceId();

  return useMutation({
    mutationFn: (adAccount: AdsAccount): Promise<Array<any>> => {
      return httpClient.post(
        `${getAdAccountsQueryUrl(workspaceId)}/${adAccount.id}/trigger-job`,
        {}
      );
    }
  });
}
