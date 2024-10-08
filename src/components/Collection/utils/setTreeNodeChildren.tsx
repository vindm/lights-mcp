import { TreeNode } from '@react-stately/data';
import { TreeData } from 'react-stately';
import { IBoardRow } from '#/src/components/Collection/Board/types';
import { columnsBase } from '#/src/components/Collection/constants';

export const setTreeNodeChildren = <T,>(props: {
  tree: TreeData<IBoardRow>;
  node: TreeNode<IBoardRow>;
  children: TreeNode<IBoardRow>[];
}) => {
  const { tree, node, children } = props;

  const base = children.reduce((acc, item) => acc + item.value.ratio, 0);
  const nextRatios = children.map((item) => Math.floor((item.value.ratio / base) * columnsBase));
  const finalCells = children.map((item, i) => ({
    ...item.value,
    ratio: nextRatios[i]
  }));

  // update source row children
  tree.update(node.key, {
    ...node.value,
    cells: finalCells
  });

  // remove source row if empty
  if (!finalCells.length) {
    tree.remove(node.key);
  }
};
