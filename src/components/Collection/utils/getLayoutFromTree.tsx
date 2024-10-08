import { TreeData } from 'react-stately';
import { IBoardCell, IBoardRow } from '#/src/components/Collection/Board/types';

export const getLayoutFromTree = (tree: TreeData<IBoardRow>): IBoardRow[] =>
  tree.items.map((row) => ({
    id: row.value.id,
    height: row.value.height || null,
    hidden: row.value.hidden || false,
    cells: row.children.map((cell) => cell.value as IBoardCell)
  }));
