import { Key } from 'react-aria-components';
import { TreeData } from 'react-stately';
import { IBoardCell, IBoardRow } from '#/src/components/Collection/Board/types';

export const resizeRow = (tree: TreeData<IBoardRow>, targetId: Key, height: number | null) => {
  const row = tree.getItem(targetId);

  tree.update(targetId, {
    ...row.value,
    height,
    cells: row.children.map((child) => child.value as IBoardCell)
  });
};
