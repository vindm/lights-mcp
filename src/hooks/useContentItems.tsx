import {
  ContentItemWithParentId,
  useCreateContentItem,
  useGetContentItems
} from '#/src/api/contentItem';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useCallback, useMemo } from 'react';

export const useContentItems = (props: { onCreated: (data: ContentItemWithParentId) => void }) => {
  const [workspace] = useWorkspace();

  const {
    data: contentItems = [],
    isLoading: isContentItemsLoading,
    isSuccess: isContentItemsLoaded
  } = useGetContentItems(workspace?.id);

  const { mutateAsync, isLoading } = useCreateContentItem(props.onCreated);

  const contentItemsRootId = useMemo(
    () => contentItems.filter((it) => it.isRoot).map((it) => it.id)[0],
    [contentItems]
  );

  const createContentItem = useCallback(
    (opts?: { isRoot?: boolean; isFolder?: boolean; parentId?: string }) => {
      const { isFolder = false, parentId = contentItemsRootId, isRoot } = opts || {};

      return mutateAsync({ isRoot, isFolder, parentId });
    },
    [contentItemsRootId]
  );

  return {
    contentItems,
    contentItemsRootId,
    isContentItemsLoading,
    isContentItemsLoaded,
    isContentItemCreating: isLoading,
    createContentItem
  };
};
