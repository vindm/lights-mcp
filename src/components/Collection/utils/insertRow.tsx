import { DropPosition, Key } from 'react-aria-components';
import { TreeData } from 'react-stately';
import { IBoardItem, IBoardRow } from '#/src/components/Collection/Board/types';
import { createRowFromCells } from '#/src/components/Collection/utils/createRowFromCells';
import { getBoardCells } from '#/src/components/Collection/utils/getBoardCells';
import { setTreeNodeChildren } from '#/src/components/Collection/utils/setTreeNodeChildren';

export const insertRow = (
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

  if (targetRow) {
    // insert new row
    if (position === 'before') {
      tree.insertBefore(targetId, targetRow);
    } else if (position === 'after') {
      tree.insertAfter(targetId, targetRow);
    }
  }
};
