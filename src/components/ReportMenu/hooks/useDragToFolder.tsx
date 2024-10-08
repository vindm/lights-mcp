import { Dispatch, SetStateAction, useState } from 'react';
import { useContentItems } from '#/packages/content-items/hooks/useContentItems';
import { useUpdateContentItemChildren } from '#/packages/content-items/queries/useContentItemMutation';
import { useContentItemsQuery } from '#/packages/content-items/queries/useContentItemsQuery';
import { useUpdateContentItemsChildren } from '#/packages/content-items/queries/useUpdateContentItemsChildren';
import { SidebarContentItem } from '#/packages/content-items/types/ContentItem';
import { findParentPath } from '#/packages/content-items/utils/orderContentItems';
import { useSessionWorkspaceId } from '#/src/context/session/hooks/useWorkspace';

export const useDragToFolder = () => {
  const { contentItems, contentItemsMap, contentItemsRootId } = useContentItems({});
  const { mutate: updateChildrens } = useUpdateContentItemsChildren();

  const [dropFolderId, setDropFolderId] = useState<string>();

  const root = contentItemsMap.get(contentItemsRootId);

  const dragToFolder = (dragId: string) => {
    if (dragId === dropFolderId || !dragId || !dropFolderId || !contentItems) {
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
          nextPrevParentChildren && {
            contentItemId: prevParentId,
            children: nextPrevParentChildren
          },
          updatedParentChildren && {
            contentItemId: updatedParentId,
            children: updatedParentChildren
          }
        ].filter(Boolean)
      );
    }
  };

  return { dragToFolder, dropFolderId, setDropFolderId };
};
