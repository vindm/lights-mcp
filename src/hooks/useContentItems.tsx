'use client';
import { useCallback, useMemo } from 'react';
import { useSessionWorkspaceId } from '#/src/context/session/hooks/useWorkspace';
import { useCreateContentItem } from '#/src/queries/useContentItemMutation';
import { useContentItemsQuery } from '#/src/queries/useContentItemsQuery';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ContentItemWithParentId } from '#/src/types/ContentItem';

export const useContentItems = (props: {
  enabled?: boolean;
  onCreated: (data: ContentItemWithParentId) => void;
}) => {
  const workspaceId = useSessionWorkspaceId();

  const {
    data: contentItems = [],
    isLoading: isContentItemsLoading,
    isSuccess: isContentItemsLoaded
  } = useContentItemsQuery(workspaceId, { enabled: props.enabled });

  const { mutateAsync, isPending } = useCreateContentItem(props.onCreated);

  const contentItemsRootId = useMemo(
    () => contentItems.filter((it) => it.isRoot).map((it) => it.id)[0],
    [contentItems]
  );

  const createContentItem = useCallback(
    (opts?: {
      isRoot?: boolean;
      isFolder?: boolean;
      parentId?: string;
      specs?: AdBreakdownSpecs;
    }) => {
      const { isFolder = false, parentId = contentItemsRootId, isRoot, specs } = opts || {};

      return mutateAsync({ isRoot, isFolder, parentId, specs });
    },
    [contentItemsRootId]
  );

  return {
    contentItems,
    contentItemsRootId,
    isContentItemsLoading,
    isContentItemsLoaded,
    isContentItemCreating: isPending,
    createContentItem
  };
};
