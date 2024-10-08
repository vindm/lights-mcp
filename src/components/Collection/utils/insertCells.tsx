import { DropPosition, Key } from 'react-aria-components';
import { TreeData } from 'react-stately';
import { IBoardItem, IBoardRow } from '#/src/components/Collection/Board/types';
import { columnsBase } from '#/src/components/Collection/constants';
import { createRowFromCells } from '#/src/components/Collection/utils/createRowFromCells';
import { getBoardCells } from '#/src/components/Collection/utils/getBoardCells';
import { getNodeByChildKey } from '#/src/components/Collection/utils/getNodeByChildKey';
import { setTreeNodeChildren } from '#/src/components/Collection/utils/setTreeNodeChildren';

export const insertCells = (
  tree: TreeData<IBoardRow>,
  targetId: Key,
  row: { cells: IBoardItem[] },
  position: DropPosition
) => {
  const { targetRow, sourceRow } = createRowFromCells({
    tree,
    cells: getBoardCells(row)
  });

  if (sourceRow) {
    // update source row
    setTreeNodeChildren({
      tree,
      node: sourceRow,
      children: sourceRow.children
    });
  }

  const targetParent = targetRow && getNodeByChildKey(tree, targetId);

  if (!targetParent) {
    return;
  }

  const ratio = Math.floor(columnsBase / (targetParent.children.length + targetRow.cells.length));
  const finalColumnsBase = columnsBase - targetRow.cells.length * ratio;
  const targetParentCells = targetParent.children.map((child) => ({
    ...child.value,
    ratio: (child.value.ratio / columnsBase) * finalColumnsBase
  }));
  const index = targetParentCells?.findIndex((cell) => cell.id === targetId);

  targetParentCells.splice(
    index + (position === 'after' ? 1 : 0),
    0,
    ...targetRow.cells.map((cell) => ({ ...cell, ratio }))
  );

  tree.update(targetParent.key, {
    ...targetParent.value,
    cells: targetParentCells
  });
};
