import { IBoardCell, IBoardItem } from '#/src/components/Collection/Board/types';

export const getBoardCells = (row: { cells: IBoardItem[] }): IBoardCell[] =>
  row.cells.map((it) => ({
    id: it.id,
    type: it.type,
    ratio: it.ratio
  }));
