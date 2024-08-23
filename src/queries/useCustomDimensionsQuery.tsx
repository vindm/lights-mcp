import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import httpClient from '#/src/api/backendHttpClient';
import { useWorkspaceId } from '#/src/context/session/hooks/useWorkspace';
import type { CustomDimension } from '#/src/types/CustomDimension';
import type { Workspace } from '#/src/types/Workspace';
import { LOGICAL_OPERATOR } from '../components/filters/AdBreakdownFilter/enums';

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
    queryFn: ({ queryKey }) => httpClient.get(getCustomBreakdownsQueryUrl(queryKey[1])),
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
        rule: {
          ...it.rule,
          conditions: it.rule.conditions || [],
          operator: it.rule.operator || LOGICAL_OPERATOR.AND
        },
        type: data.breakdownType
      }));

      return httpClient.post(customBreakdownApiUrl, data);
    },
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: getCustomBreakdownsQueryKey(workspaceId) });
    }
  });
}

export function useUpdateCustomBreakdownMutation() {
  const queryClient = useQueryClient();
  const workspaceId = useWorkspaceId();

  const queryKey = getCustomBreakdownsQueryKey(workspaceId);

  return useMutation({
    mutationFn: (data: CustomDimension): Promise<CustomDimension> => {
      data.workspaceId = workspaceId;
      data.expressions = data.expressions.map((it) => {
        it.type = data.breakdownType;
        it.rule = {
          ...it.rule,
          conditions: it.rule.conditions || [],
          operator: it.rule.operator || LOGICAL_OPERATOR.AND
        };

        return it;
      });

      return httpClient.put(`${customBreakdownApiUrl}/${data.id}`, data);
    },
    onMutate: async (data) => {
      await queryClient.cancelQueries({ queryKey });

      const previousTodos = queryClient.getQueryData(queryKey);

      await queryClient.setQueryData(queryKey, (prev: CustomDimension[]) =>
        prev.map((item) => (item.id === data.id ? data : item))
      );

      return { previousTodos };
    },
    onError: (err, newTodo, context) => {
      queryClient.setQueryData(queryKey, context?.previousTodos);
    },
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey });
    }
  });
}

export function useDeleteCustomBreakdownMutation() {
  const queryClient = useQueryClient();
  const workspaceId = useWorkspaceId();

  return useMutation({
    mutationFn: (data: CustomDimension): Promise<CustomDimension> => {
      return httpClient.del(`${customBreakdownApiUrl}/${data.id}`);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: getCustomBreakdownsQueryKey(workspaceId) });
    }
  });
}
