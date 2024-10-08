import { DroppableCollectionReorderEvent } from 'react-aria';
import { toast } from 'react-toastify';
import { useContentItems } from '#/packages/content-items/hooks/useContentItems';
import { useUpdateContentItemsChildren } from '#/packages/content-items/queries/useUpdateContentItemsChildren';
import { ContentItem } from '#/packages/content-items/types/ContentItem';
import { isFolderContentItem } from '#/packages/content-items/utils/type';

export const useOnReorder = ({ openedFolders }: { openedFolders: { [key: string]: boolean } }) => {
  const { contentItems, contentItemsRootId, contentItemsMap } = useContentItems({});
  const { mutate: updateChildrens } = useUpdateContentItemsChildren();

  const parentMap = new Map<string, ContentItem | null>(
    contentItems.map((item) => item.children.map((childId) => [childId, item])).flat(1) as [
      string,
      ContentItem | null
    ][]
  );

  const root = contentItemsRootId ? contentItemsMap?.get(contentItemsRootId) : undefined;

  const onReorder = (e: DroppableCollectionReorderEvent) => {
    if (!contentItems) {
      return;
    }

    // dragged item
    const dragId = [...e.keys][0].toString();
    const dragItem = contentItemsMap.get(dragId);

    const initialPrevParent = parentMap.get(dragId);
    const prevParent = initialPrevParent || root;
    const prevParentId = prevParent?.id;

    const nextPrevParentChildren = prevParent?.children.filter((id) => id !== dragId);

    // target item (after or before which the dragged item is put)
    const targetId = e.target.key.toString();
    const targetItem = contentItemsMap.get(targetId);
    const targetChildren = targetItem?.children;

    if (targetId === dragId) {
      return;
    }

    // after or before
    const direction = e.target.dropPosition;
    const updatedParentId =
      isFolderContentItem(targetItem) &&
      direction === 'after' &&
      openedFolders[targetId] &&
      targetChildren?.length &&
      targetChildren?.length > 0
        ? targetId
        : (parentMap.get(targetId)?.id as string);

    if (
      // updatedParentId === targetId ||
      !isFolderContentItem(dragItem) &&
      updatedParentId === contentItemsRootId
    ) {
      toast.warning(`Please, move the report to a board.`);

      return;
    }

    const updatedParentChildren =
      updatedParentId === prevParentId
        ? nextPrevParentChildren
        : contentItemsMap.get(updatedParentId)?.children;

    const nextUpdatedParentChildren = [...(updatedParentChildren ?? [])];

    const nextTargetIndex = nextUpdatedParentChildren.indexOf(targetId);

    if (direction === 'before') {
      nextUpdatedParentChildren.splice(nextTargetIndex, 0, dragId);
    } else if (direction === 'after') {
      nextUpdatedParentChildren.splice(nextTargetIndex + 1, 0, dragId);
    }

    if (nextUpdatedParentChildren.includes(updatedParentId)) {
      return;
    }

    if (prevParentId === updatedParentId && updatedParentId) {
      updateChildrens([{ contentItemId: updatedParentId, children: nextUpdatedParentChildren }]);

      return;
    }

    if (nextPrevParentChildren && prevParentId) {
      updateChildrens([
        { contentItemId: prevParentId, children: nextPrevParentChildren },
        { contentItemId: updatedParentId, children: nextUpdatedParentChildren }
      ]);
    }
  };

  return { onReorder };
};
