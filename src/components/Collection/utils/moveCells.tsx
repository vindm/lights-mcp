import { DropPosition, Key } from 'react-aria-components';
import { TreeData } from 'react-stately';
import { IBoardRow } from '#/src/components/Collection/Board/types';
import { getNodeByChildKey } from '#/src/components/Collection/utils/getNodeByChildKey';

export const moveCells = (
  tree: TreeData<IBoardRow>,
  targetId: Key,
  keys: Key[],
  position: DropPosition
) => {
  const parentItem = getNodeByChildKey(tree, targetId);

  if (!parentItem) {
    return;
  }

  const index = parentItem.children.findIndex((child) => child.key === targetId);
  const shift = position === 'before' ? 0 : 1;

  keys.forEach((movedKey, i) => {
    tree.move(movedKey, parentItem.key, index + shift + i);
  });
};
