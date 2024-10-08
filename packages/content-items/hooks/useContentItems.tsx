import { useMemo } from 'react';
import { Key } from 'react-aria-components';
import { useContentItemsQuery } from '#/packages/content-items/queries/useContentItemsQuery';
import { ContentItem } from '#/packages/content-items/types/ContentItem';
import {
  isFolderContentItem,
  isRootContentItem,
  isTempContentItem
} from '#/packages/content-items/utils/type';
import { useSessionWorkspaceId } from '#/src/context/session/hooks/useWorkspace';
import { sortItemsByRoot } from '../utils/sortItemsByRoot';

export const useContentItems = (props?: { enabled?: boolean }) => {
  const { enabled } = props || {};

  const workspaceId = useSessionWorkspaceId();

  const {
    data: contentItemsResult = [],
    isLoading: isContentItemsLoading,
    isSuccess: isContentItemsLoaded
  } = useContentItemsQuery(workspaceId || '', {
    enabled
  });

  const loadedItems = useMemo<ContentItem[]>(() => {
    const childrenAssigned = new Set();

    return contentItemsResult.map((item) => {
      return {
        ...item,
        children:
          isFolderContentItem(item) || isRootContentItem(item)
            ? (item.children
                .map((childId) => {
                  if (childrenAssigned.has(childId)) {
                    return null;
                  }

                  childrenAssigned.add(childId);

                  return childId;
                })
                .filter(Boolean) as string[])
            : []
      };
    });
  }, [contentItemsResult]);

  const itemsParentMap = useMemo(
    () =>
      new Map<string, ContentItem['id'] | null>(
        loadedItems.map((item) => item.children.map((childId) => [childId, item.id])).flat(1) as [
          string,
          ContentItem['id'] | null
        ][]
      ),
    [loadedItems]
  );

  const contentItems = useMemo(
    () =>
      loadedItems
        ?.filter(
          (item) =>
            isTempContentItem(item) || isRootContentItem(item) || itemsParentMap.has(item.id)
        )
        .map((item) => ({
          ...item,
          children:
            item.children?.filter(
              (childId) => childId !== item.id && loadedItems.some((i) => i.id === childId)
            ) || []
        })),
    [loadedItems, itemsParentMap]
  );

  const contentItemsMap = useMemo(
    () => new Map<Key, ContentItem>(contentItems?.map((it) => [it.id, it])),
    [contentItems]
  );

  const contentItemsRootId = useMemo(
    () => contentItems.find((it) => isRootContentItem(it))?.id,
    [contentItems]
  );

  const contentItemsRoot = useMemo(
    () => (contentItemsRootId ? contentItemsMap.get(contentItemsRootId) : null),
    [contentItemsRootId, contentItemsMap]
  );

  const sidebarContentItems = useMemo(
    () => sortItemsByRoot(contentItemsRoot?.children, contentItems),
    [contentItems, contentItemsRoot?.children]
  );

  return {
    contentItems,
    contentItemsMap,
    sidebarContentItems,
    contentItemsRootId,
    contentItemsRoot,
    isContentItemsLoading,
    isContentItemsLoaded
  };
};
