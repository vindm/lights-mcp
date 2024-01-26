import { useMutation, useQueryClient } from '@tanstack/react-query';
import httpClient from '#/src/api/backendHttpClient';
import { getContentItemQueryKey } from '#/src/queries/useContentItemQuery';

export function usePublishReportMutation(id: string | undefined) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => {
      return httpClient.post(`/content-item/${id}/publish`, {});
    },
    onSuccess: (v) => {
      queryClient.setQueryData(getContentItemQueryKey(id!), () => {
        return v;
      });
    }
  });
}

export function useUnpublishReportMutation(id: string | undefined) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => {
      return httpClient.post(`/content-item/${id}/unpublish`, {});
    },
    onSuccess: (v) => {
      queryClient.setQueryData(getContentItemQueryKey(id!), () => {
        return v;
      });
    }
  });
}
