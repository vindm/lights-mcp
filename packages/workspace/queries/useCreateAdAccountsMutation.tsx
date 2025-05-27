import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getContentItemsQueryKey } from '#/packages/content-item/queries/useContentItemsQuery';
import { getAdAccountsImportStatusQueryKey } from '#/packages/workspace/queries/useAdAccountsImportStatusQuery';
import {
  getAdAccountsQueryKey,
  getAdAccountsQueryUrl,
  getWorkspaceQueryKey
} from '#/packages/workspace/queries/useWorkspaceQuery';
import { WorkspaceAdAccountRequest } from '#/packages/workspace/types/WorkspaceAdAccountRequest';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export function useCreateAdAccountsMutation() {
  const workspaceId = useSessionWorkspaceId();

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (adAccounts: Array<WorkspaceAdAccountRequest>): Promise<Array<any>> => {
      return httpClient.post(`${getAdAccountsQueryUrl(workspaceId)}/add`, { adAccounts });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getAdAccountsQueryKey(workspaceId!) });
      queryClient.invalidateQueries({ queryKey: getContentItemsQueryKey(workspaceId!) });
      queryClient.invalidateQueries({ queryKey: getWorkspaceQueryKey(workspaceId!) });
      queryClient.invalidateQueries({ queryKey: getAdAccountsImportStatusQueryKey(workspaceId) });
    }
  });
}
