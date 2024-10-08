import { minRatio } from '#/src/components/Collection/Board/BoardRow/useRowItems';
import { IBoardCell } from '#/src/components/Collection/Board/types';
import { calcWidthByRatio } from '#/src/components/Collection/Board/utils/calcWidthByRatio';
import { columnsBase } from '#/src/components/Collection/constants';

export const calcBoardWidths = (props: {
  cells: IBoardCell[];
  pageWidth: number;
  gap: number;
}): Record<string, number> => {
  const { cells, pageWidth, gap } = props;

  const base = cells.reduce((acc, item) => acc + Math.max(item.ratio, minRatio), 0);
  const nextRatios = cells.map((item) =>
    Math.floor((Math.max(item.ratio, minRatio) / base) * columnsBase)
  );

  return cells.reduce(
    (acc, item, i) => ({
      ...acc,
      [item.id]: calcWidthByRatio(nextRatios[i], pageWidth, gap)
    }),
    {}
  );
};
