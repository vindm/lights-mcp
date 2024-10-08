import { v4 as uuid } from 'uuid';
import { IBoardCell } from '#/src/components/Collection/Board/types';

export const createRow = (props: { cells: IBoardCell[] }) => {
  const { cells = [] } = props;

  return {
    id: uuid(),
    height: null,
    cells
  };
};
