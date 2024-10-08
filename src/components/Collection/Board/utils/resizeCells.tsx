import { Key } from 'react-aria-components';
import { TreeData } from 'react-stately';
import { IBoardRow } from '#/src/components/Collection/Board/types';
import { columnsBase } from '#/src/components/Collection/constants';

export const resizeCells = (
  tree: TreeData<IBoardRow>,
  targetId: Key,
  ratios: Record<Key, number>
) => {
  const parent = tree.getItem(targetId);
  const totalRatio = parent.children.reduce(
    (acc, cell) => acc + (ratios[cell.key] || cell.ratio),
    0
  );

  parent.children.forEach((item, i, arr) => {
    let nextRatio = ratios[item.key] || item.value.ratio;

    if (i === arr.length - 1) {
      if (totalRatio < columnsBase) {
        nextRatio += columnsBase - totalRatio;
      } else if (totalRatio > columnsBase) {
        nextRatio -= totalRatio - columnsBase;
      }
    }

    tree.update(item.key, {
      ...item.value,
      ratio: nextRatio
    });
  });
};
