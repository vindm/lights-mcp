import { TreeData } from 'react-stately';
import { IBoardRow } from '#/src/components/Collection/Board/types';

export const getChildrenFromTree = (tree: TreeData<IBoardRow>) =>
  tree.items.map((item) => item.children.map((child) => child.key)).flat();
