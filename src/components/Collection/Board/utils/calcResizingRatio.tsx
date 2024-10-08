import { Key } from 'react-aria-components';
import { IBoardItem } from '#/src/components/Collection/Board/types';
import { calcRatioByWidth } from '#/src/components/Collection/Board/utils/calcRatioByWidth';

export const calcResizingRatio = (
  items: Partial<IBoardItem>[],
  resizingKey: Key | null,
  rowWidth: number,
  gap: number
): number => {
  const itemIndex = items.findIndex((item) => item.id === resizingKey);
  const item = items[itemIndex];
  const itemWidth = item?.width;
  const itemRatio = itemWidth && rowWidth ? calcRatioByWidth(itemWidth, rowWidth, gap) : null;
  const prevRatios =
    itemIndex > 0 ? items.slice(0, itemIndex).reduce((acc, item) => acc + item.ratio, 0) : 0;

  return prevRatios + (itemRatio || 0);
};
