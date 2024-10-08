import { Key } from 'react';
import { ContentItem } from '#/packages/content-items/types/ContentItem';
import { isFolderContentItem, isReportContentItem } from '#/packages/content-items/utils/type';

export const minHeightFolderBackgroundFn = ({
  contentItem,
  openedFolders,
  dropFolderBackgroundId,
  contentItemsMap
}: {
  contentItem: ContentItem;
  openedFolders: Record<string, boolean>;
  dropFolderBackgroundId?: string;
  contentItemsMap: Map<Key, ContentItem>;
}) => {
  if (!isFolderContentItem(contentItem) || !dropFolderBackgroundId) {
    return undefined;
  }

  if (dropFolderBackgroundId === contentItem.id && !openedFolders[contentItem.id]) {
    return 1;
  }

  if (
    (contentItem.children.includes(dropFolderBackgroundId) &&
      isReportContentItem(contentItemsMap.get(dropFolderBackgroundId))) ||
    dropFolderBackgroundId === contentItem.id
  ) {
    let height = 1 + contentItem.children.length;

    const analyzeChildren = (children?: string[]) => {
      if (!children) {
        return;
      }

      children.forEach((child) => {
        if (openedFolders[child]) {
          const ch = contentItemsMap.get(child);

          height = height + (ch?.children?.length ?? 0);

          analyzeChildren(ch?.children);
        }
      });
    };

    analyzeChildren(contentItem.children);

    return height;
  }

  return undefined;
};
