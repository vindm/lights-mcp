import debounce from 'lodash/debounce';
import { useMemo } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { useUpdateContentItemChildren } from '#/packages/content-items/queries/useContentItemMutation';
import { ContentItem, ContentItemType } from '#/packages/content-items/types/ContentItem';
import { IBoardRow } from '#/src/components/Collection/Board/types';

export const useCollectionLayout = (id: string, specs: ContentItem['specs']) => {
  const analytics = useAnalytics();
  const { mutateAsync: updateChildren } = useUpdateContentItemChildren();

  const handleLayoutChange = useMemo(
    () =>
      debounce(({ layout, children }) => {
        analytics.track('contentItem.updateData', { type: ContentItemType.BOARD, id });
        return updateChildren({ contentItemId: id, children, specs: { rows: layout } });
      }, 300),
    [analytics, id, updateChildren]
  );

  const layout = useMemo<IBoardRow[]>(() => {
    return (
      specs?.rows?.map((row) => ({
        id: row.id,
        height: row.height || null,
        hidden: row.hidden || false,
        cells: row.cells.map((cell) => ({
          id: cell.id,
          ratio: cell.ratio ?? cell.ration,
          type: cell.type
        }))
      })) || undefined
    );
  }, [specs]);

  return {
    layout,
    handleLayoutChange
  };
};
