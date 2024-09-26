import { NodeModel } from '@minoru/react-dnd-treeview';
import { UseMutateAsyncFunction } from '@tanstack/react-query';
import { objectHash } from '#/packages/ui';
import { ContentItem, ContentItemWithParentId } from '#/src/types/ContentItem';
import { ContentItemTreeItem } from '../../types/ContentItemTreeItem';

export interface ChangeResult {
  newParentId: string | number | null;
  newParentChildren: (string | number)[];
  oldParentId?: string | number | null;
  oldParentChildren?: (string | number)[];
}

export type CreateContentItemMutation = UseMutateAsyncFunction<
  ContentItemWithParentId,
  unknown,
  { isRoot?: boolean; isFolder: boolean; parentId?: string }
>;

export interface TreeItemProps {
  createContentItem: CreateContentItemMutation;
  setOpenRenameModal: (v: ContentItemTreeItem) => void;
  setOpenDeleteModal: (v: ContentItemTreeItem) => void;
}

const getChangedParent = (
  tree: NodeModel<ContentItemTreeItem>[],
  idSet: Set<string | number>,
  parentId: string | number
): ChangeResult | null => {
  const changedItem = tree.find((item) => idSet.has(item.id) && item.id === parentId);
  return changedItem
    ? { newParentId: parentId, newParentChildren: changedItem.data?.children || [] }
    : null;
};

export function findChangedParent(
  oldTree: NodeModel<ContentItemTreeItem>[],
  newTree: NodeModel<ContentItemTreeItem>[]
): ChangeResult | null {
  const oldTreeIdSet = new Set(oldTree.map((item) => item.id));
  const newTreeIdSet = new Set(newTree.map((item) => item.id));

  // Check for added items
  for (const item of newTree) {
    if (!oldTreeIdSet.has(item.id)) {
      return getChangedParent(newTree, newTreeIdSet, item.parent);
    }
  }

  // Check for removed items
  if (oldTree.length > newTree.length) {
    for (const item of oldTree) {
      if (!newTreeIdSet.has(item.id)) {
        return getChangedParent(newTree, newTreeIdSet, item.parent);
      }
    }
  }

  return null;
}

export function findChangedParents(
  oldTree: NodeModel<ContentItemTreeItem>[],
  newTree: NodeModel<ContentItemTreeItem>[]
): ChangeResult | null {
  const oldTreeMap = new Map(oldTree.map((node) => [node.id, node]));

  for (let i = 0; i < newTree.length; i++) {
    const newNode = newTree[i];
    const oldNode = oldTreeMap.get(newNode.id);

    if (newNode.data?.isRoot) {
      continue;
    }

    if (oldNode?.parent !== newNode.parent) {
      return {
        newParentId: newNode.parent,
        newParentChildren: newTree
          .filter((node) => node.parent === newNode.parent)
          .map((child) => child.id),
        oldParentId: oldNode?.parent || undefined,
        oldParentChildren: oldNode
          ? oldTree
              .find((node) => node.id === oldNode.parent)
              ?.data?.children.filter((childId) => childId !== newNode.id) || []
          : []
      };
    }
  }

  for (let i = 0; i < newTree.length; i++) {
    const newNode = newTree[i];
    const oldNode = oldTreeMap.get(newNode.id);
    const oldOrder = oldTree.indexOf(oldNode!);

    if (newNode.data?.isRoot) {
      continue;
    }

    if (i !== oldOrder) {
      const filteredNewTree = newTree.filter((node) => node.parent === newNode.parent);

      return {
        newParentId: newNode.parent,
        newParentChildren: filteredNewTree.map((node) => node.id)
      };
    }
  }

  return null;
}

export const mapToTree = (
  props: TreeItemProps,
  pathname: string,
  contentItems: ContentItem[]
): NodeModel<ContentItemTreeItem>[] => {
  const childrenPassed = new Set();
  const processNode = (
    parentId: string | null,
    node: ContentItem
  ): NodeModel<ContentItemTreeItem>[] => {
    if (childrenPassed.has(node.id)) {
      return [];
    }

    childrenPassed.add(node.id);

    const treeItem = toTreeItem(props, pathname, node);
    const { index, isFolder, children, data } = treeItem;

    const treeNode: NodeModel<ContentItemTreeItem> = {
      id: index,
      parent: parentId || '0',
      text: data.name,
      droppable: isFolder,
      data: treeItem
    };

    const childrenNodes = isFolder
      ? children.flatMap((childId) => {
          const childNode = contentItems.find((item) => item.id === childId);
          return childNode ? processNode(index, childNode) : [];
        })
      : [];

    return [treeNode, ...childrenNodes];
  };

  return contentItems
    .filter((item) => item.isRoot)
    .flatMap((rootItem) => processNode(null, rootItem));
};

export const toTreeItem = (
  props: TreeItemProps,
  pathname: string,
  item: ContentItem
): ContentItemTreeItem => {
  const treeItem = {
    index: item.id,
    canMove: true,
    canRename: true,
    isFolder: item.isFolder || item.isRoot,
    isRoot: item.isRoot,
    children: item.children,
    data: {
      icon: item.icon,
      name: item.name || 'Untitled',
      current: `/report/${item.id}` === pathname
    }
  };

  const ret: ContentItemTreeItem = {
    ...treeItem,
    hash: objectHash(treeItem),
    actions: {
      addItem(isFolder: boolean) {
        props.createContentItem({ isFolder, parentId: treeItem.index });
      },
      openRenameModal() {
        props.setOpenRenameModal(ret);
      },
      openDeleteModal() {
        props.setOpenDeleteModal(ret);
      }
    }
  };

  return ret;
};

export const getInitialOpen = (
  tree: NodeModel<ContentItemTreeItem>[],
  selectedNodeId: string | number,
  rootId: string
): NodeModel['id'][] => {
  const result: NodeModel['id'][] = [];

  const findParent = (nodeId: string | number): string | number | undefined => {
    const node = tree.find((item) => item.id === nodeId);
    return node ? node.parent : undefined;
  };

  let currentNodeId: string | number | undefined = findParent(selectedNodeId);

  while (currentNodeId && currentNodeId !== rootId) {
    result.push(currentNodeId);
    currentNodeId = findParent(currentNodeId);
  }

  return result;
};
