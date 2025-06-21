import { useMutation, useQueryClient } from '@tanstack/react-query';
import { v4 as uuid } from 'uuid';
import { useAnalytics } from '#/packages/analytics';
import { getContentItemQueryKey } from '#/packages/content-item/queries/useContentItemQuery';
import { getContentItemsQueryKey } from '#/packages/content-item/queries/useContentItemsQuery';
import {
  ContentItem,
  ContentItemType,
  ContentItemWithParentId
} from '#/packages/content-item/types/ContentItem';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export function createContentItemApi(data: Partial<ContentItem>): Promise<ContentItemWithParentId> {
  return httpClient
    .post('/content-item', data)
    .then((res) => ({ ...res, parentId: data.parentId }));
}

export function useContentItemCreateMutation(props: {
  onCreated?: (data: ContentItemWithParentId) => void;
  onSuccess?: (data: ContentItemWithParentId) => void;
  onError?: (err: Error) => void;
  source?: string;
}) {
  const { onCreated, onSuccess, onError, source } = props;
  const analytics = useAnalytics();

  const workspaceId = useSessionWorkspaceId() || '';
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: {
      isRoot?: boolean;
      isFolder: boolean;
      parentId?: string;
      childIdAfter?: string;
      specs?: AdBreakdownSpecs;
      name?: string;
      description?: string;
      children?: string[];
      type?: ContentItemType;
    }) => {
      const { childIdAfter, ...item } = data;

      return createContentItemApi({
        ...item,
        workspaceId: workspaceId as string | undefined
      }).then(async (createdItem) => {
        const parent =
          queryClient.getQueryData<ContentItem>(getContentItemQueryKey(item.parentId)) ||
          queryClient
            .getQueryData<ContentItem[]>(getContentItemsQueryKey(workspaceId))
            ?.find((item) => item.id === createdItem.parentId);

        // fixme: should be moved to BE
        if (parent && !parent.children.includes(createdItem.id)) {
          let updatedChildren = [...parent.children];

          if (childIdAfter) {
            const index = updatedChildren.indexOf(childIdAfter);
            if (index !== -1) {
              updatedChildren.splice(index, 0, createdItem.id);
            } else {
              updatedChildren.push(createdItem.id);
            }
          } else {
            updatedChildren.push(createdItem.id);
          }

          updatedChildren = updatedChildren.filter((childId) => childId !== 'draft');

          return Promise.all([
            createdItem,
            httpClient.post(`/content-item/${parent.id}/children`, {
              children: updatedChildren
            })
          ]);
        }

        return Promise.all([createdItem]);
      });
    },
    onMutate: async (data) => {
      const { childIdAfter, ...item } = data;

      const tempId = uuid();

      await queryClient.cancelQueries({ queryKey: getContentItemsQueryKey(workspaceId!) });

      let updatedChildren: string[] = [];

      queryClient.setQueryData<ContentItem[]>(getContentItemsQueryKey(workspaceId!), (input) => {
        if (input) {
          return [
            ...input.map((it) => {
              if (item.parentId === it.id) {
                updatedChildren = [...it.children];

                if (childIdAfter) {
                  const index = updatedChildren.indexOf(childIdAfter);
                  if (index !== -1) {
                    updatedChildren.splice(index, 0, tempId);
                  } else {
                    updatedChildren.push(tempId);
                  }
                } else {
                  updatedChildren.push(tempId);
                }

                return { ...it, children: updatedChildren };
              } else {
                return it;
              }
            }),
            { ...item, id: tempId, temp: true } as ContentItem
          ];
        }
      });

      queryClient.setQueryData<ContentItem>(
        getContentItemQueryKey(item.parentId),
        (it: ContentItem | undefined) =>
          it
            ? {
                ...it,
                children: updatedChildren.length > 0 ? updatedChildren : [...it.children, tempId]
              }
            : it
      );

      return {
        tempId
      };
    },
    onError: (err, variables, context) => {
      if (!context?.tempId) return;

      queryClient.setQueryData<ContentItem[]>(getContentItemsQueryKey(workspaceId!), (input) => {
        if (input) {
          return input
            .filter((it) => it.id !== context.tempId) // Remove the optimistically added item
            .map((it) => {
              if (variables.parentId === it.id) {
                return {
                  ...it,
                  children: it.children.filter((childId) => childId !== context.tempId) // Remove tempId from parent's children
                };
              }
              return it;
            });
        }
      });

      queryClient.setQueryData<ContentItem>(
        getContentItemQueryKey(variables.parentId),
        (parent: ContentItem | undefined) => {
          if (!parent) return parent;
          return {
            ...parent,
            children: parent.children.filter((childId) => childId !== context.tempId) // Remove tempId from parent's children
          };
        }
      );

      onError?.(err);
      console.error('Failed to create content item:', err);
    },
    onSuccess: async (data, variables, context) => {
      const [createdItem, updatedParent] = data || [];

      if (createdItem) {
        await queryClient.setQueryData<ContentItem>(
          getContentItemQueryKey(createdItem?.id),
          createdItem
        );
      }

      if (updatedParent) {
        await queryClient.setQueryData<ContentItem>(
          getContentItemQueryKey(updatedParent?.id),
          updatedParent
        );
      }

      await onCreated?.(createdItem, updatedParent);

      await Promise.all([
        queryClient.setQueryData<ContentItem[]>(getContentItemsQueryKey(workspaceId!), (input) => {
          if (input) {
            return [
              ...input.map((it) => {
                if (context.tempId === it.id) {
                  return createdItem;
                }

                if (createdItem.parentId === it.id) {
                  const children = it.children.filter((c) => c !== context.tempId);

                  return {
                    ...it,
                    children: children.includes(createdItem.id) ? children : updatedParent.children
                  };
                }

                return it;
              })
            ];
          }
        })
      ]);

      analytics.track('contentItem.create', {
        type: createdItem.type,
        source
      });

      if (onSuccess) {
        return onSuccess(createdItem, updatedParent);
      }
    }
  });
}
