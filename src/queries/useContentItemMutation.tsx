import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import httpClient from '#/src/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/context/session/hooks/useWorkspace';
import { getContentItemQueryKey } from '#/src/queries/useContentItemQuery';
import { getContentItemsQueryKey } from '#/src/queries/useContentItemsQuery';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { ContentItem, ContentItemWithParentId } from '#/src/types/ContentItem';

export function createContentItemApi(data: any): Promise<ContentItemWithParentId> {
  return httpClient
    .post('/content-item', data)
    .then((res) => ({ ...res, parentId: data.parentId }));
}

export function useUpdateContentItemChildren() {
  return useMutation({
    mutationFn: ({
      contentItemId,
      children
    }: {
      contentItemId: string | number | null;
      children: (string | number)[];
    }): Promise<ContentItem> => {
      if (!contentItemId) return Promise.reject('No content item uuid');
      return httpClient.post(`/content-item/${contentItemId}/children`, { children });
    }
  });
}

export function useUpdateContentItemNameMutation(id: string | undefined) {
  const queryClient = useQueryClient();
  const workspaceId = useSessionWorkspaceId();

  return useMutation<ContentItem, AxiosError, { name: string }>({
    mutationFn: (data) => {
      if (id == null) return Promise.reject('No report uuid');
      return httpClient.post(`/content-item/${id}/name`, data);
    },
    onMutate: async (data) => {
      await queryClient.setQueryData<ContentItem>(getContentItemQueryKey(id!), (input) => {
        if (input) {
          return { ...input, ...data };
        }
      });
    },
    onSuccess: async (report) => {
      queryClient.setQueryData<ContentItem>(getContentItemQueryKey(id!), report);
      await queryClient.invalidateQueries({ queryKey: getContentItemsQueryKey(workspaceId!) });
    }
  });
}

export function useUpdateContentItemNameAndIconMutation(id: string | undefined) {
  const queryClient = useQueryClient();
  const workspaceId = useSessionWorkspaceId();
  return useMutation({
    mutationFn: (data: { name: string; icon: string }): Promise<ContentItem> => {
      if (id == null) return Promise.reject('No report uuid');
      return httpClient.post(`/content-item/${id}/name_icon`, data);
    },
    onMutate: async (data: { name: string }) => {
      await queryClient.setQueryData<ContentItem>(getContentItemQueryKey(id!), (input) => {
        if (input) {
          return { ...input, ...data };
        }
      });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: getContentItemQueryKey(id!) });
      await queryClient.invalidateQueries({ queryKey: getContentItemsQueryKey(workspaceId!) });
    }
  });
}

export function useCreateContentItem(onSuccess?: (data: ContentItemWithParentId) => void) {
  const workspaceId = useSessionWorkspaceId();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: {
      isRoot?: boolean;
      isFolder: boolean;
      parentId?: string;
      specs?: AdBreakdownSpecs;
    }) =>
      createContentItemApi({
        ...data,
        workspaceId
      }),
    onSuccess: async (data) => {
      queryClient.setQueryData<ContentItem[]>(getContentItemsQueryKey(workspaceId!), (input) => {
        if (input) {
          return [
            ...input.map((it) => {
              if (data.parentId == it.id) {
                return { ...it, children: [...it.children, data.id] };
              } else {
                return it;
              }
            }),
            data
          ];
        }
      });
      if (onSuccess) {
        await onSuccess(data);
      }
    }
  });
}

export function useUpdateContentItemIconMutation(id: string | undefined) {
  const queryClient = useQueryClient();
  const workspaceId = useSessionWorkspaceId();
  return useMutation({
    mutationFn: (data: { icon: string }): Promise<ContentItem> => {
      if (id == null) return Promise.reject('No report uuid');
      return httpClient.post(`/content-item/${id}/icon`, data);
    },
    onMutate: (data: { icon: string }) => {
      queryClient.setQueryData<ContentItem>(getContentItemQueryKey(id!), (input) => {
        if (input) {
          return { ...input, ...data };
        }
      });
    },
    onSuccess: (data: ContentItem) => {
      queryClient.setQueryData<ContentItem[]>(getContentItemsQueryKey(workspaceId!), (input) => {
        if (input) {
          return input.map((it) => (it.id === data.id ? data : it));
        }
      });
    }
  });
}

export function useUpdateContentItemDescriptionMutation(id: string | undefined) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (description: string) => {
      if (id == null) return Promise.reject('No report uuid');
      return httpClient.post<ContentItem>(`/content-item/${id}/description`, {
        description: description
      });
    },
    onMutate: (description) => {
      queryClient.setQueryData<ContentItem>(getContentItemQueryKey(id!), (old) => {
        if (old) {
          return { ...old, description };
        }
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
  return useMutation<ContentItem, AxiosError, AdBreakdownSpecs>({
    mutationKey: getUpdateContentItemSpecsMutationQueryKey(id),
    mutationFn: (specs) => {
      if (id == null) return Promise.reject('No report uuid');

      return httpClient.post(`/content-item/${id}/specs`, { specs });
    },
    onMutate: (specs) => {
      queryClient.setQueryData<ContentItem>(getContentItemQueryKey(id!), (old) => {
        if (old) {
          return { ...old, specs: specs };
        }
      });
    },
    onSuccess: (report) => {
      queryClient.setQueryData<ContentItem>(getContentItemQueryKey(id!), report);
    }
  });
}

export function useDeleteContentItemMutation() {
  const queryClient = useQueryClient();
  const workspaceId = useSessionWorkspaceId();
  return useMutation({
    mutationFn: (id: string) => {
      return httpClient.del<void>(`/content-item/${id}`).then(() => id);
    },
    onSuccess: (id) => {
      queryClient.setQueryData<ContentItem[]>(getContentItemsQueryKey(workspaceId!), (input) => {
        if (input) {
          return input
            .map((it) => {
              if (it.id == id) {
                return null;
              }
              if (it.children.includes(id)) {
                return { ...it, children: it.children.filter((c) => c != id) };
              } else {
                return it;
              }
            })
            .filter(Boolean) as ContentItem[];
        }
      });
    }
  });
}
