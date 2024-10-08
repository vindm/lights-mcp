import { TreeNode } from '@react-stately/data';
import { Key } from 'react-aria-components';
import { TreeData } from 'react-stately';
import { IBoardRow } from '#/src/components/Collection/Board/types';

export const getNodeByChildKey = (
  tree: TreeData<IBoardRow>,
  key: Key
): TreeNode<IBoardRow> | null => tree.getItem(tree.getItem(key).parentKey) || null;
