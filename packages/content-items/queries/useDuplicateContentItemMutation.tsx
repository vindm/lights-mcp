import { useMutation, useQueryClient } from '@tanstack/react-query';
import { v4 as uuid } from 'uuid';
import { useAnalytics } from '#/packages/analytics';
import { useContentItems } from '#/packages/content-items/hooks/useContentItems';
import { ContentItem } from '#/packages/content-items/types/ContentItem';
import httpClient from '#/src/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/context/session/hooks/useWorkspace';
import { getContentItemQueryKey } from './useContentItemQuery';
import { getContentItemsQueryKey } from './useContentItemsQuery';
import { useUpdateContentItemsChildren } from './useUpdateContentItemsChildren';

export function useDuplicateContentItemMutation({
  onCreated
}: {
  onCreated: (data: ContentItem) => void;
}) {
  const analytics = useAnalytics();
  const { mutate: updateChildrens } = useUpdateContentItemsChildren();
  const { contentItems, contentItemsMap } = useContentItems({});
  const queryClient = useQueryClient();
  const workspaceId = useSessionWorkspaceId() || '';

  return useMutation({
    mutationFn: async (id: string) => {
      return await httpClient
        .post(`/content-item/${id}/duplicate`, {})
        .then((data) => ({ ...data, originId: id }));
    },
    onMutate: async (id: string) => {
      const tempId = uuid();

      const parent = contentItems?.find((i) => i.children.includes(id));
      const item = contentItemsMap.get(id);

      await queryClient.cancelQueries({ queryKey: getContentItemsQueryKey(workspaceId) });

      queryClient.setQueryData<ContentItem[]>(getContentItemsQueryKey(workspaceId), (input) => {
        if (input) {
          if (!parent) {
            return input;
          }

          return [
            ...input.map((it) => {
              if (parent.id === it.id) {
                return { ...it, children: [...it.children, tempId] };
              } else {
                return it;
              }
            }),
            { ...item, id: tempId, temp: true } as ContentItem
          ];
        }
      });

      queryClient.setQueryData<ContentItem>(
        getContentItemQueryKey(parent?.id),
        (it: ContentItem | undefined) =>
          it
            ? {
                ...it,
                children: [...it.children, tempId]
              }
            : it
      );

      return { tempId };
    },
    onSuccess: async (data, _variables, context) => {
      const { originId, id } = data;
      analytics.track('contentItem.duplicate', data);

      const parent = contentItems.find((i) => i.children.includes(originId));
      const updatedParent = parent;

      if (parent?.id) {
        updateChildrens([
          {
            contentItemId: parent.id,
            children: parent.children.map((child) => (child === context.tempId ? id : child))
          }
        ]);
      }

      await Promise.all([
        queryClient.setQueryData<ContentItem[]>(getContentItemsQueryKey(workspaceId), (input) => {
          if (input) {
            return [
              ...input.map((it) => {
                if (context.tempId === it.id) {
                  return data;
                }

                if (parent?.id === it.id) {
                  const children = it.children.filter((c) => c !== context.tempId);
                  const updatedChildren = children.includes(data.id)
                    ? children
                    : [...children, data.id];
                  if (updatedParent) {
                    updatedParent.children = updatedChildren;
                  }
                  return {
                    ...it,
                    children: updatedChildren
                  };
                }

                return it;
              })
            ];
          }
        }),
        updatedParent &&
          queryClient.setQueryData<ContentItem>(getContentItemQueryKey(parent?.id), {
            ...updatedParent
          })
      ]);

      analytics.track('contentItem.duplicate', data);

      if (onCreated) {
        onCreated(data);
      }
    },
    onError: (_error, _id, context) => {
      queryClient.setQueryData<ContentItem[]>(
        getContentItemQueryKey(workspaceId),
        (oldContentItems) => {
          return oldContentItems?.map((item) => {
            if (context?.tempId && item.children.includes(context?.tempId)) {
              return {
                ...item,
                children: item.children.filter((child) => child !== context?.tempId)
              };
            }
            return item;
          });
        }
      );
    }
  });
}
