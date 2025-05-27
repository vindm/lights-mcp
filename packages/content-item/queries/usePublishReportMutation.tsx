import { useMutation, useQueryClient } from '@tanstack/react-query';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';
import { getContentItemQueryKey } from './useContentItemQuery';
import { getContentItemsQueryKey } from './useContentItemsQuery';

export function usePublishReportMutation(id: string | undefined, noOptimistic = false) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => {
      return httpClient.post(`/content-item/${id}/publish`, {});
    },
    onSuccess: (v) => {
      if (noOptimistic) {
        return;
      }

      queryClient.setQueryData(getContentItemQueryKey(id), v);
    }
  });
}

export function useUnpublishReportMutation(id: string | undefined) {
  const queryClient = useQueryClient();
  const workspaceId = useSessionWorkspaceId();
  return useMutation({
    mutationFn: () => {
      return httpClient.post(`/content-item/${id}/unpublish`, {});
    },
    onSuccess: (v) => {
      queryClient.setQueryData(getContentItemQueryKey(id), v);
      queryClient.invalidateQueries({ queryKey: getContentItemsQueryKey(workspaceId) });
    }
  });
}
