import { Key } from 'react-aria-components';
import { minRatio } from '#/src/components/Collection/Board/BoardRow/useRowItems';
import { IBoardCell } from '#/src/components/Collection/Board/types';
import { columnsBase } from '#/src/components/Collection/constants';

export const getMaxCellRatio = (id: Key, items: IBoardCell[]) => {
  const index = items.findIndex((item) => item.id === id);

  return columnsBase - index * minRatio - (items.length - 1 - index) * minRatio;
};
