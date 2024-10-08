import { useMutation, useQueryClient } from '@tanstack/react-query';
import { v4 as uuid } from 'uuid';
import { useAnalytics } from '#/packages/analytics';
import { getContentItemQueryKey } from '#/packages/content-items/queries/useContentItemQuery';
import { getContentItemsQueryKey } from '#/packages/content-items/queries/useContentItemsQuery';
import { ContentItem, ContentItemWithParentId } from '#/packages/content-items/types/ContentItem';
import httpClient from '#/src/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/context/session/hooks/useWorkspace';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export function createContentItemApi(data: Partial<ContentItem>): Promise<ContentItemWithParentId> {
  return httpClient
    .post('/content-item', data)
    .then((res) => ({ ...res, parentId: data.parentId }));
}

export function useContentItemCreateMutation(props: {
  onCreated?: (data: ContentItemWithParentId) => void;
  onSuccess?: (data: ContentItemWithParentId) => void;
}) {
  const { onCreated, onSuccess } = props;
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
          const updatedChildren = [...parent.children];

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
      // TODO: Utilize childIdAfter to put content-item in the proper place of layout
      const { childIdAfter, ...item } = data;

      const tempId = uuid();

      await queryClient.cancelQueries({ queryKey: getContentItemsQueryKey(workspaceId!) });

      queryClient.setQueryData<ContentItem[]>(getContentItemsQueryKey(workspaceId!), (input) => {
        if (input) {
          return [
            ...input.map((it) => {
              if (item.parentId === it.id) {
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
        getContentItemQueryKey(item.parentId),
        (it: ContentItem | undefined) =>
          it
            ? {
                ...it,
                children: [...it.children, tempId]
              }
            : it
      );

      return {
        tempId
      };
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
                    children: children.includes(createdItem.id)
                      ? children
                      : [...children, createdItem.id]
                  };
                }

                return it;
              })
            ];
          }
        })
      ]);

      analytics.track('contentItem.create', createdItem);

      if (onSuccess) {
        return onSuccess(createdItem, updatedParent);
      }
    }
  });
}
