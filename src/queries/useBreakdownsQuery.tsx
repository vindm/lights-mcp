import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import httpClient from '#/src/api/backendHttpClient';
import type { ContentItem } from '#/src/types/ContentItem';
import { getContentItemQueryKey } from '#/src/queries/useContentItemQuery';
import { getContentItemsQueryKey } from '#/src/queries/useContentItemsQuery';

export function getCustomBreakdownsQueryKey(workspaceId?: string) {
  return ['customBreakdowns', workspaceId];
}

export function getAdAccountsQueryUrl(workspaceId: string) {
  return `/workspace/${workspaceId}/ad-account`;
}

export function useGetCustomBreakdownQuery() {
  const workspaceId = useWorkspace()[0]?.id;

  return useQuery({
    queryKey: getCustomBreakdownsQueryKey(workspaceId),
    queryFn: ({ queryKey }) => httpClient.get<any[]>(`/breakdown/custom?workspaceId=${workspaceId}`),
    enabled: Boolean(workspaceId)
  });
}

export function usePostCustomBreakdown() {
  const queryClient = useQueryClient();
  const workspaceId = useWorkspace()[0]?.id;
  return useMutation({
    mutationFn: (data: any): Promise<ContentItem> => {
      data.workspaceId = workspaceId;
      return httpClient.post(`/breakdown/custom/`, data);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: getCustomBreakdownsQueryKey(workspaceId) });
    }
  });
}
