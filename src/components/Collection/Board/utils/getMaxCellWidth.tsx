import { Key } from 'react-aria-components';
import { IBoardCell } from '#/src/components/Collection/Board/types';
import { calcGap } from '#/src/components/Collection/Board/utils/calcGap';
import { calcWidthByRatio } from '#/src/components/Collection/Board/utils/calcWidthByRatio';
import { getMaxCellRatio } from '#/src/components/Collection/Board/utils/getMaxCellRatio';

export const getMaxCellWidth = (id: Key, items: IBoardCell[], rowWidth: number) => {
  const gap: number = calcGap(items);
  const maxRatio = getMaxCellRatio(id, items);

  return calcWidthByRatio(maxRatio, rowWidth, gap);
};
