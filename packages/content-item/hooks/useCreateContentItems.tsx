'use client';
import { useFlag } from '@unleash/nextjs';
import { useCallback } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { useContentItemCreateMutation } from '#/packages/content-item/queries/useContentItemCreateMutation';
import { ContentItemWithParentId } from '#/packages/content-item/types/ContentItem';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { useContentItemsActionsContext } from '../components/ContentItemActionsProvider';

export type CreateContentItemArgs = {
  isRoot?: boolean;
  isFolder?: boolean;
  parentId?: string;
  specs?: AdBreakdownSpecs;
  name?: string;
  description?: string;
  rootId?: string;
  childIdAfter?: string;
};

export const useCreateContentItems = (props: {
  enabled?: boolean;
  source?: string;
  onCreated?: (data: ContentItemWithParentId) => void;
  onReject?: () => void;
}) => {
  const analytics = useAnalytics();
  const { subscription } = useSubscription();
  const { paywallTrigger } = useContentItemsActionsContext();
  const { mutateAsync, isPending, isSuccess } = useContentItemCreateMutation({
    source: props.source,
    onCreated: props.onCreated
  });

  const withContentItemLimit = useFlag('superads.content-item.limit');

  const {
    contentItems,
    contentItemsMap,
    contentItemsRootId,
    isContentItemsLoading,
    isContentItemsLoaded
  } = useContentItems({
    enabled: props.enabled
  });

  const createContentItem = useCallback(
    (opts?: CreateContentItemArgs) => {
      if (withContentItemLimit && !subscription?.flags.contentItemsCreation) {
        paywallTrigger(PAYWALL_TYPE.CONTENT_ITEMS_LIMIT);
        analytics.track('upgrade.paywall', {
          currentSubscription: subscription?.type,
          paywallType: PAYWALL_TYPE.CONTENT_ITEMS_LIMIT
        });
        props.onReject?.();
        return;
      }

      const {
        isFolder = false,
        rootId = contentItemsRootId,
        parentId = rootId,
        isRoot,
        specs,
        name,
        description,
        childIdAfter
      } = opts || {};

      return mutateAsync({
        isRoot,
        isFolder,
        parentId,
        specs,
        name,
        description,
        children: [],
        childIdAfter
      });
    },
    [
      contentItemsRootId,
      mutateAsync,
      paywallTrigger,
      props.onReject,
      subscription?.flags.contentItemsCreation,
      withContentItemLimit
    ]
  );

  return {
    contentItems,
    contentItemsMap,
    contentItemsRootId,
    isContentItemsLoading,
    isContentItemsLoaded,
    isContentItemCreating: isPending,
    isContentItemCreated: isSuccess,
    createContentItem
  };
};
