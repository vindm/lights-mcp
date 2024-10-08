'use client';
import { useCallback } from 'react';
import { useContentItems } from '#/packages/content-items/hooks/useContentItems';
import { useContentItemCreateMutation } from '#/packages/content-items/queries/useContentItemCreateMutation';
import { ContentItemWithParentId } from '#/packages/content-items/types/ContentItem';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const useCreateContentItems = (props: {
  enabled?: boolean;
  onCreated?: (data: ContentItemWithParentId) => void;
}) => {
  const { mutateAsync, isPending, isSuccess } = useContentItemCreateMutation({
    onCreated: props.onCreated
  });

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
    (opts?: {
      isRoot?: boolean;
      isFolder?: boolean;
      parentId?: string;
      specs?: AdBreakdownSpecs;
      name?: string;
      description?: string;
      rootId?: string;
      childIdAfter?: string;
    }) => {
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
    [contentItemsRootId]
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
