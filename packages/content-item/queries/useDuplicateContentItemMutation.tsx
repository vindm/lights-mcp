import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useFlag } from '@unleash/nextjs';
import { v4 as uuid } from 'uuid';
import { useAnalytics } from '#/packages/analytics';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';
import { getContentItemQueryKey } from './useContentItemQuery';
import { getContentItemsQueryKey } from './useContentItemsQuery';
import { useUpdateContentItemsChildren } from './useUpdateContentItemsChildren';
import { useContentItemsActionsContext } from '../components/ContentItemActionsProvider';

export function useDuplicateContentItemMutation({
  onCreated,
  onReject
}: {
  onCreated: (data: ContentItem) => void;
  onReject?: () => void;
}) {
  const analytics = useAnalytics();
  const { subscription } = useSubscription();
  const { paywallTrigger } = useContentItemsActionsContext();
  const { mutate: updateChildrens } = useUpdateContentItemsChildren({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getContentItemsQueryKey(workspaceId) });
    }
  });
  const { contentItems, contentItemsMap } = useContentItems({});
  const queryClient = useQueryClient();
  const workspaceId = useSessionWorkspaceId() ?? '';

  const withContentItemLimit = useFlag('superads.content-item.limit');

  return useMutation({
    mutationFn: async (id: string) => {
      if (withContentItemLimit && !subscription?.flags.contentItemsCreation) {
        paywallTrigger(PAYWALL_TYPE.CONTENT_ITEMS_LIMIT);
        analytics.track('upgrade.paywall', {
          currentSubscription: subscription?.type,
          paywallType: PAYWALL_TYPE.CONTENT_ITEMS_LIMIT + '-duplicate'
        });
        onReject?.();
        return;
      }

      return await httpClient
        .post(`/content-item/${id}/duplicate`, {})
        .then((data) => ({ ...data, originId: id }));
    },
    onMutate: async (id: string) => {
      if (withContentItemLimit && !subscription?.flags.contentItemsCreation) {
        return;
      }

      await queryClient.cancelQueries({ queryKey: getContentItemsQueryKey(workspaceId) });

      const tempId = uuid();
      const parent = contentItems?.find((i) => i.children.includes(id));
      const item = contentItemsMap.get(id);
      const originalItemIndex = parent?.children.findIndex((child) => child === item?.id);

      const parentChildren =
        parent?.children && originalItemIndex !== undefined && originalItemIndex !== -1
          ? [
              ...parent.children.slice(0, originalItemIndex + 1),
              tempId,
              ...parent.children.slice(originalItemIndex + 1)
            ]
          : parent?.children;

      queryClient.setQueryData<ContentItem[]>(getContentItemsQueryKey(workspaceId), (input) => {
        if (input) {
          if (!parent) {
            return input;
          }

          return [
            ...input.map((it) => {
              if (parent.id === it.id) {
                return {
                  ...it,
                  children: parentChildren ?? [...(parentChildren || []), tempId]
                };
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
                children: parentChildren ?? [...(parentChildren ?? []), tempId]
              }
            : it
      );

      return { tempId };
    },
    onSuccess: async (data, _variables, context) => {
      const { originId, id } = data;
      analytics.track('contentItem.duplicate', data);

      const parent = contentItems.find((i) => i.children.includes(originId));
      const updatedParent = { ...parent } as ContentItem;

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

      if (parent?.id) {
        updateChildrens([
          {
            contentItemId: parent.id,
            children: parent.children.map((child) => (child === context.tempId ? id : child))
          }
        ]);
      }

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
