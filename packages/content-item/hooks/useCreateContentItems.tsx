'use client';
import { useCallback } from 'react';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { useContentItemCreateMutation } from '#/packages/content-item/queries/useContentItemCreateMutation';
import { ContentItemWithParentId } from '#/packages/content-item/types/ContentItem';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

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
}) => {
  const { mutateAsync, isPending, isSuccess } = useContentItemCreateMutation({
    source: props.source,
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
    (opts?: CreateContentItemArgs) => {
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
