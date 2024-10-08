import { Key } from 'react-aria-components';
import { minRatio } from '#/src/components/Collection/Board/BoardRow/useRowItems';
import { IBoardCell } from '#/src/components/Collection/Board/types';
import { calcGap } from '#/src/components/Collection/Board/utils/calcGap';
import { calcWidthByRatio } from '#/src/components/Collection/Board/utils/calcWidthByRatio';

export const getMinCellWidth = (id: Key, items: IBoardCell[], rowWidth: number) => {
  const gap: number = calcGap(items);

  return calcWidthByRatio(minRatio, rowWidth, gap);
};
