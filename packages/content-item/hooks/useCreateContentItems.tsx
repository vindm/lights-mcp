'use client';
import { useFlag } from '@unleash/nextjs';
import { useCallback } from 'react';
import { toast } from 'react-toastify';
import { useAnalytics } from '#/packages/analytics';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { useContentItemCreateMutation } from '#/packages/content-item/queries/useContentItemCreateMutation';
import {
  ContentItemType,
  ContentItemWithParentId
} from '#/packages/content-item/types/ContentItem';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';
import { useContentItemsActionsContext } from '../components/ContentItemActionsProvider';

export type CreateContentItemArgs = {
  type?: ContentItemType;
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
  onError?: (err: Error) => void;
  onReject?: () => void;
}) => {
  const analytics = useAnalytics();
  const { subscription } = useSubscription();
  const { paywallTrigger } = useContentItemsActionsContext();
  const { mutateAsync, isPending, isSuccess } = useContentItemCreateMutation({
    source: props.source,
    onCreated: props.onCreated,
    onError: useCallback(
      (err) => {
        toast.error(
          err?.status === 403
            ? `You don’t have permission to create reports in this workspace.`
            : 'Failed to create a report. Please try again.',
          { autoClose: 5000 }
        );
        props.onError?.(err);
      },
      [props.onError]
    )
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
        childIdAfter,
        type
      } = opts || {};

      return mutateAsync({
        isRoot,
        isFolder,
        parentId,
        specs,
        name,
        description,
        children: [],
        childIdAfter,
        type
      });
    },
    [
      analytics,
      contentItemsRootId,
      mutateAsync,
      paywallTrigger,
      props,
      subscription?.flags.contentItemsCreation,
      subscription?.type,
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
