import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import type { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { normalizeDimensions } from '#/packages/custom-dimension/utils/normalizeDimensions';
import { getModelFieldsQueryKey } from '#/packages/model-field/queries/useModelFieldsQuery';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export const customBreakdownApiUrl = '/custom-dimension';

export type CustomBreakdownsQueryKey = [string, Workspace['id'] | undefined];

export function getCustomBreakdownsQueryKey(
  workspaceId?: Workspace['id']
): CustomBreakdownsQueryKey {
  return ['customBreakdowns', workspaceId];
}

export function getCustomBreakdownsQueryUrl(workspaceId: Workspace['id'] | undefined) {
  return `${customBreakdownApiUrl}?workspaceId=${workspaceId}`;
}

export function useCustomBreakdownQuery() {
  const workspaceId = useWorkspaceId();

  return useQuery<CustomDimension[], AxiosError, CustomDimension[], CustomBreakdownsQueryKey>({
    queryKey: getCustomBreakdownsQueryKey(workspaceId),
    queryFn: ({ queryKey }) =>
      httpClient
        .get<CustomDimension[]>(getCustomBreakdownsQueryUrl(queryKey[1]))
        .then(normalizeDimensions),
    enabled: Boolean(workspaceId)
  });
}

export function useCreateCustomBreakdownMutation() {
  const queryClient = useQueryClient();
  const workspaceId = useWorkspaceId();

  return useMutation({
    mutationFn: (data: Partial<CustomDimension>): Promise<CustomDimension> => {
      data.workspaceId = workspaceId;
      data.expressions = data?.expressions?.map((it) => ({
        ...it,
        type: data.breakdownType
      }));

      return httpClient.post(customBreakdownApiUrl, data);
    },
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: getCustomBreakdownsQueryKey(workspaceId) });
      await queryClient.invalidateQueries({ queryKey: getModelFieldsQueryKey() });
    }
  });
}

export const getCustomBreakdownMutationQueryKey = () => ['update-custom-breakdown'];

export function useUpdateCustomBreakdownMutation() {
  const queryClient = useQueryClient();
  const workspaceId = useWorkspaceId();

  const queryKey = getCustomBreakdownsQueryKey(workspaceId);

  return useMutation({
    mutationKey: getCustomBreakdownMutationQueryKey(),
    mutationFn: (data: CustomDimension): Promise<CustomDimension> => {
      data.workspaceId = workspaceId;
      data.expressions = data.expressions.map((it) => ({
        ...it,
        type: data.breakdownType
      }));

      return httpClient.put(`${customBreakdownApiUrl}/${data.id}`, data);
    },
    onMutate: async (data) => {
      await queryClient.cancelQueries({ queryKey });

      const previous = queryClient.getQueryData(queryKey);

      await queryClient.setQueryData(queryKey, (prev: CustomDimension[]) =>
        prev.map((item) => (item.id === data.id ? data : item))
      );

      return { previous };
    },
    onError: (err, newTodo, context) => {
      queryClient.setQueryData(queryKey, context?.previous);
    },
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey });
      await queryClient.invalidateQueries({ queryKey: getModelFieldsQueryKey() });
      await queryClient.invalidateQueries({ queryKey: ['getQueryResult'] });
    }
  });
}

export const getCustomBreakdownDeleteUrl = (id: string) => `${customBreakdownApiUrl}/${id}`;

export function useDeleteCustomBreakdownMutation() {
  const queryClient = useQueryClient();
  const workspaceId = useWorkspaceId();

  return useMutation({
    mutationFn: (data: CustomDimension): Promise<CustomDimension> => {
      return httpClient.del(getCustomBreakdownDeleteUrl(data.id));
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: getCustomBreakdownsQueryKey(workspaceId) });
      await queryClient.invalidateQueries({ queryKey: getModelFieldsQueryKey() });
    }
  });
}
