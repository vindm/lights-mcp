import { useState } from 'react';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { useUpdateContentItemsChildren } from '#/packages/content-item/queries/useUpdateContentItemsChildren';
import { findParentPath } from '#/packages/content-item/utils';

export const useDragToFolder = () => {
  const { contentItems, contentItemsMap, contentItemsRootId } = useContentItems({});
  const { mutate: updateChildrens } = useUpdateContentItemsChildren();

  const [dropFolderId, setDropFolderId] = useState<string>();

  const root = contentItemsRootId ? contentItemsMap.get(contentItemsRootId) : undefined;

  const dragToFolder = (dragId: string) => {
    if (dragId === dropFolderId || !dragId || !dropFolderId || !contentItems || !root) {
      return;
    }

    const dropFolderParents = findParentPath(dropFolderId, contentItems);

    if (dropFolderParents.includes(dragId)) {
      return;
    }

    const initialPrevParent = contentItems.find((item) => item.children.includes(dragId));
    const prevParent = initialPrevParent || root;
    const prevParentId = prevParent?.id;
    const nextPrevParentChildren = prevParent?.children.filter((id) => id !== dragId);

    const updatedParent = contentItemsMap.get(dropFolderId);
    const updatedParentId = updatedParent?.id;
    const updatedParentChildren = [...(updatedParent?.children || []), dragId];

    if (nextPrevParentChildren || updatedParentChildren) {
      updateChildrens(
        [
          nextPrevParentChildren && prevParentId
            ? {
                contentItemId: prevParentId,
                children: nextPrevParentChildren
              }
            : undefined,
          updatedParentChildren && updatedParentId
            ? {
                contentItemId: updatedParentId,
                children: updatedParentChildren
              }
            : undefined
        ].filter(Boolean) as {
          contentItemId: string;
          children: string[];
        }[]
      );
    }
  };

  return { dragToFolder, dropFolderId, setDropFolderId };
};
