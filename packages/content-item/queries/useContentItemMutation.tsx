import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import {
  ItemMutateContext,
  onItemOptimisticMutate,
  onItemOptimisticMutateError,
  onItemOptimisticMutateSuccess,
  setItem
} from '#/packages/content-item/queries/optimistic-utils';
import type { ContentItem } from '#/packages/content-item/types/ContentItem';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';
import { getContentItemQueryKey } from './useContentItemQuery';

export function useUpdateContentItemNameMutation(id: string | undefined) {
  const queryClient = useQueryClient();
  const workspaceId = useSessionWorkspaceId();
  const contentItem = queryClient.getQueryData<ContentItem>(getContentItemQueryKey(id));

  return useMutation<ContentItem, AxiosError, { name: string }, ItemMutateContext | null>({
    mutationFn: ({ name }) =>
      id == null
        ? Promise.reject('Update name: No report uuid')
        : httpClient.put(`/content-item/${id}`, { name, description: contentItem?.description }),
    onMutate: (data) => onItemOptimisticMutate(id, data, { workspaceId, queryClient }),
    onError: (_err, _newData, context) =>
      onItemOptimisticMutateError(context, { workspaceId, queryClient }),
    onSuccess: (contentItem) =>
      onItemOptimisticMutateSuccess(id, contentItem, { workspaceId, queryClient })
  });
}

export function useUpdateContentItemDescriptionMutation(id: string | undefined) {
  const queryClient = useQueryClient();
  const workspaceId = useSessionWorkspaceId();
  const contentItem = queryClient.getQueryData<ContentItem>(getContentItemQueryKey(id));

  return useMutation<ContentItem, AxiosError, string, ItemMutateContext | null>({
    mutationFn: (description) =>
      id == null
        ? Promise.reject('Update description: No report uuid')
        : httpClient.put<ContentItem>(`/content-item/${id}`, {
            description,
            name: contentItem?.name
          }),
    onMutate: (description) =>
      onItemOptimisticMutate(id, { description }, { workspaceId, queryClient }),
    onError: (_err, _newData, context) =>
      onItemOptimisticMutateError(context, { workspaceId, queryClient }),
    onSuccess: (contentItem) =>
      onItemOptimisticMutateSuccess(id, contentItem, { workspaceId, queryClient })
  });
}
export function useUpdateContentItemNameAndDescriptionMutation(id: string | undefined) {
  const queryClient = useQueryClient();
  const workspaceId = useSessionWorkspaceId();

  return useMutation<
    ContentItem,
    AxiosError,
    { name: string; description: string },
    ItemMutateContext | null
  >({
    mutationFn: ({ name, description }) =>
      id == null
        ? Promise.reject('Update name and description: No report uuid')
        : httpClient.put<ContentItem>(`/content-item/${id}`, {
            description,
            name
          }),
    onMutate: ({ name, description }) =>
      onItemOptimisticMutate(id, { name, description }, { workspaceId, queryClient }),
    onError: (_err, _newData, context) =>
      onItemOptimisticMutateError(context, { workspaceId, queryClient }),
    onSuccess: (contentItem) =>
      onItemOptimisticMutateSuccess(id, contentItem, { workspaceId, queryClient })
  });
}

export function useUpdateContentItemChildren() {
  const queryClient = useQueryClient();
  const workspaceId = useSessionWorkspaceId();

  return useMutation<
    ContentItem,
    Error,
    {
      contentItemId: string | null;
      children: string[];
      specs: AdBreakdownSpecs;
    },
    ItemMutateContext | null
  >({
    mutationFn: async ({ contentItemId, children, specs }) => {
      if (!contentItemId) {
        return Promise.reject('No content item uuid');
      }
      if (specs) {
        await httpClient.post(`/content-item/${contentItemId}/specs`, { specs });
      }

      return httpClient.post(`/content-item/${contentItemId}/children`, { children });
    },
    onMutate: ({ contentItemId, children, specs }) => {
      return onItemOptimisticMutate(
        contentItemId,
        { children, specs },
        { queryClient, workspaceId }
      );
    },
    onError: (_err, _newData, context) => {
      return onItemOptimisticMutateError(context, { workspaceId, queryClient });
    },
    onSuccess: (contentItem) => {
      return onItemOptimisticMutateSuccess(contentItem.id, contentItem, {
        workspaceId,
        queryClient
      });
    }
  });
}

export const getUpdateContentItemSpecsMutationQueryKey = (id?: ContentItem['id']) => [
  'content-item-specs',
  id
];

export function useUpdateContentItemSpecsMutation(id: string | undefined) {
  const queryClient = useQueryClient();
  const workspaceId = useSessionWorkspaceId();

  return useMutation<ContentItem, AxiosError, AdBreakdownSpecs>({
    mutationKey: getUpdateContentItemSpecsMutationQueryKey(id),
    mutationFn: (specs) =>
      id == null
        ? Promise.reject('Update specs: No report uuid')
        : httpClient.post(`/content-item/${id}/specs`, { specs }),
    onSuccess: (contentItem) => setItem(id || null, contentItem, { workspaceId, queryClient })
  });
}
