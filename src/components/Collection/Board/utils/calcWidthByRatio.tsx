import { columnsBase, columnsGap } from '#/src/components/Collection/constants';

export const calcWidthByRatio = (ratio: number, rowWidth: number, gap: number): number =>
  rowWidth
    ? parseFloat(((rowWidth + columnsGap) * (ratio / columnsBase) - columnsGap).toFixed(2))
    : 0;
