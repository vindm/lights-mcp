import { AxiosError } from 'axios';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import type { Workspace } from '#/src/types/Workspace';
import httpClient from '#/src/api/backendHttpClient';
import type { ContentItem } from '#/src/types/ContentItem';

export type CustomBreakdown = any;

export const customBreakdownApiUrl = '/breakdown/custom';

export type CustomBreakdownsQueryKey = [string, Workspace['id'] | undefined];

export function getCustomBreakdownsQueryKey(
  workspaceId?: Workspace['id']
): CustomBreakdownsQueryKey {
  return ['customBreakdowns', workspaceId];
}

export function getCustomBreakdownsQueryUrl(workspaceId: Workspace['id'] | undefined) {
  return `/breakdown/custom?workspaceId=${workspaceId}`;
}

export function useCustomBreakdownQuery() {
  const workspaceId = useWorkspace()[0]?.id;

  return useQuery<CustomBreakdown[], AxiosError, CustomBreakdown[], CustomBreakdownsQueryKey>({
    queryKey: getCustomBreakdownsQueryKey(workspaceId),
    queryFn: ({ queryKey }) =>
      httpClient.get<CustomBreakdown[]>(getCustomBreakdownsQueryUrl(queryKey[1])),
    enabled: Boolean(workspaceId)
  });
}

export function useCustomBreakdownMutation() {
  const queryClient = useQueryClient();
  const workspaceId = useWorkspace()[0]?.id;

  return useMutation({
    mutationFn: (data: any): Promise<ContentItem> => {
      data.workspaceId = workspaceId;
      return httpClient.post(customBreakdownApiUrl, data);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: getCustomBreakdownsQueryKey(workspaceId) });
    }
  });
}
