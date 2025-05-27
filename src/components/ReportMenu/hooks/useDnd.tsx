import { useState } from 'react';
import { useDragAndDrop } from 'react-aria-components';
import { ContentItem } from '#/packages/content-item';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { contentItemName, isFolderContentItem } from '#/packages/content-item/utils/type';
import { ChartType } from '#/packages/model/types/ChartType';
import { useDragToFolder } from './useDragToFolder';
import { useOnReorder } from './useOnReorder';
import { VIEWS_DECL } from '../../visualizations/Chart/ChartSwitcher';

export const useDnd = ({ openedFolders }: { openedFolders: Record<string, boolean> }) => {
  const { contentItems, contentItemsMap } = useContentItems({});
  const { onReorder } = useOnReorder({
    openedFolders
  });
  const { dragToFolder, dropFolderId, setDropFolderId } = useDragToFolder();

  const [dropFolderBackgroundId, setDropFolderBackgroundId] = useState<string>();

  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) =>
      [...keys].map((key) => {
        const item = contentItemsMap.get(key.toString());
        return {
          'sidebar/plain': contentItemName(item),
          'sidebar/selectedVisualization': item?.specs?.config?.selectedVisualization || '',
          'sidebar/type': item?.type || '',
          'sidebar/children':
            item?.children?.length && item?.children?.length > 0
              ? item?.children.length.toString()
              : ''
        };
      }),
    onReorder,
    onDragEnd(e) {
      const dragId = [...e.keys][0].toString();
      const isFolder = isFolderContentItem(contentItems.find((i) => i.id === dropFolderId));

      if (isFolder) {
        dragToFolder(dragId);
      }

      setDropFolderBackgroundId(undefined);
    },
    onItemDrop(e) {
      setDropFolderId(e.target.key.toString());
    },
    shouldAcceptItemDrop(e) {
      setDropFolderBackgroundId(e.key.toString());

      return isFolderContentItem(contentItems.find((i) => i.id === e.key.toString()));
    },
    renderDragPreview(items) {
      const item = items[0];
      const isFolder = isFolderContentItem({ type: item['sidebar/type'] } as ContentItem);
      const childrenLength = isFolder && Number(item['sidebar/children']);
      const Icon = !isFolder
        ? item['sidebar/selectedVisualization']
          ? VIEWS_DECL?.[item['sidebar/selectedVisualization'] as ChartType]?.Icon
          : VIEWS_DECL[ChartType.LINE].Icon
        : null;

      return (
        <div className='bg-neutral-200 p-2 text-xs tracking-wide flex gap-2 items-center min-w-36 rounded-md'>
          {Icon && <Icon className='w-4 h-4' />}

          {childrenLength && (
            <div className='bg-neutral-400 rounded-md p-1 font-medium text-xs w-6 h-6 items-center justify-center text-center flex'>
              {childrenLength}
            </div>
          )}

          <span className='truncate'>{items[0]['sidebar/plain']}</span>
        </div>
      );
    }
  });

  return { dragAndDropHooks, dropFolderBackgroundId };
};
