import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getAdAccountsQueryKey,
  getAdAccountsQueryUrl
} from '#/packages/workspace/queries/useWorkspaceQuery';
import { WorkspaceAdAccountRequest } from '#/packages/workspace/types/WorkspaceAdAccountRequest';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export function useSyncAdAccountsMutation() {
  const workspaceId = useSessionWorkspaceId();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (adAccounts: Array<WorkspaceAdAccountRequest>): Promise<Array<any>> => {
      return httpClient.post(`${getAdAccountsQueryUrl(workspaceId)}/sync`, adAccounts);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getAdAccountsQueryKey(workspaceId!) });
    }
  });
}
