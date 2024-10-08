import { useMemo } from 'react';
import { useContentItems } from '#/packages/content-items/hooks/useContentItems';
import { findParentPath } from '#/packages/content-items/utils/orderContentItems';
import { isFolderContentItem } from '#/packages/content-items/utils/type';
import { minHeightFolderBackgroundFn } from '../minHeightFolderBackgroundFn';

export const useReportContentItems = ({
  openedFolders,
  dropFolderBackgroundId
}: {
  openedFolders: Record<string, boolean>;
  dropFolderBackgroundId?: string;
}) => {
  const { contentItems, sidebarContentItems, contentItemsMap, isContentItemsLoading } =
    useContentItems({});

  const reportContentItems = useMemo(() => {
    return sidebarContentItems.map((item) => {
      const open = openedFolders[item.id];
      const parentPath = findParentPath(item.id, contentItems);

      const parents = contentItems
        .filter((i) => isFolderContentItem(i) && parentPath?.includes(i.id))
        .map((i) => openedFolders[i.id]);
      const parentOpen = parents?.every(Boolean);
      const hideChild = parentPath?.length > 0 && !parentOpen;
      const marginLeft = parentPath?.length * 14;

      const minHeightFolderBackground = minHeightFolderBackgroundFn({
        openedFolders,
        contentItem: item,
        dropFolderBackgroundId,
        contentItemsMap
      });

      return {
        ...item,
        open,
        hideChild,
        marginLeft,
        selectedVisualization: item.specs?.config?.selectedVisualization,
        minHeightFolderBackground
      };
    });
  }, [contentItems, contentItemsMap, dropFolderBackgroundId, openedFolders, sidebarContentItems]);

  return { reportContentItems, isContentItemsLoading };
};
