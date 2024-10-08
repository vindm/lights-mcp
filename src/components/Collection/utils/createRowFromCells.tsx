import { TreeNode } from '@react-stately/data';
import { TreeData } from 'react-stately';
import { IBoardCell, IBoardRow } from '#/src/components/Collection/Board/types';
import { createRow } from '#/src/components/Collection/utils/createRow';
import { getNodeByChildKey } from '#/src/components/Collection/utils/getNodeByChildKey';

export const createRowFromCells = (props: {
  tree: TreeData<IBoardRow>;
  cells: IBoardCell[];
}): {
  targetRow: IBoardRow | null;
  sourceRow: TreeNode<IBoardRow> | null;
} => {
  const { tree, cells } = props;

  if (!cells.length) {
    return {
      targetRow: null,
      sourceRow: null
    };
  }

  const targetRow: IBoardRow = createRow({ cells });
  const sourceRow: TreeNode<IBoardRow> | null = getNodeByChildKey(tree, cells[0].id);

  return {
    targetRow,
    sourceRow: sourceRow
      ? {
          ...sourceRow,
          children: sourceRow.children.filter((child) =>
            cells.every((cell) => cell.id !== child.key)
          )
        }
      : null
  };
};
