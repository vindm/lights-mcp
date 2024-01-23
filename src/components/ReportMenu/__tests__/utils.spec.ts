import { NodeModel } from '@minoru/react-dnd-treeview';
import {
  ChangeResult,
  CreateContentItemMutation,
  TreeItemProps,
  findChangedParent,
  findChangedParents,
  getInitialOpen,
  mapToTree
} from '../utils';
import { ContentItemTreeItem } from '#/src/types/ContentItemTreeItem';
import { ContentItem } from '#/src/types/ContentItem';

import { AdBreakdownModelValue } from '#/src/types/AdBreakdownModel';

const mockNode = (
  id: string | number,
  parentId: string | number | null,
  children: (string | number)[] = []
): NodeModel<ContentItemTreeItem> => ({
  id,
  parent: parentId || '0',
  text: `Index ${id}`,
  data: {
    index: `Index ${id}`,
    canMove: true,
    canRename: true,
    isFolder: true,
    isRoot: false,
    children,
    data: {
      icon: null,
      name: `Node ${id}`,
      current: false
    },
    hash: id as number,
    actions: {}
  }
});

const tree: NodeModel<ContentItemTreeItem>[] = [
  {
    id: '1',
    parent: '0',
    text: 'Folder 1',
    droppable: true,
    data: {
      actions: expect.anything(),
      hash: expect.anything(),
      index: '1',
      canMove: true,
      canRename: true,
      isFolder: true,
      isRoot: true,
      children: ['2', '3'],
      data: {
        icon: 'folder-icon',
        name: 'Folder 1',
        current: false
      }
    }
  },
  {
    id: '2',
    parent: '1',
    text: 'File 1',
    droppable: false,
    data: {
      actions: expect.anything(),
      hash: expect.anything(),
      index: '2',
      canMove: true,
      canRename: true,
      isFolder: false,
      isRoot: false,
      children: [],
      data: {
        icon: 'file-icon',
        name: 'File 1',
        current: false
      }
    }
  },
  {
    id: '3',
    parent: '1',
    text: 'File 2',
    droppable: false,
    data: {
      actions: expect.anything(),
      hash: expect.anything(),
      index: '3',
      canMove: true,
      canRename: true,
      isFolder: false,
      isRoot: false,
      children: [],
      data: {
        icon: 'file-icon',
        name: 'File 2',
        current: false
      }
    }
  }
];

describe('findChangedParent', () => {
  it('returns null when there are no changes', () => {
    const oldTree: NodeModel<ContentItemTreeItem>[] = [mockNode(1, null), mockNode(2, 1)];
    const newTree: NodeModel<ContentItemTreeItem>[] = [mockNode(1, null), mockNode(2, 1)];

    const result: ChangeResult | null = findChangedParent(oldTree, newTree);

    expect(result).toBeNull();
  });

  it('returns the new parent and children when an item is added', () => {
    const oldTree: NodeModel<ContentItemTreeItem>[] = [mockNode(1, null, [2]), mockNode(2, 1)];
    const newTree: NodeModel<ContentItemTreeItem>[] = [
      mockNode(1, null, [2, 3]),
      mockNode(2, 1),
      mockNode(3, 1)
    ];

    const result: ChangeResult | null = findChangedParent(oldTree, newTree);

    expect(result).toEqual({
      newParentId: 1,
      newParentChildren: [2, 3]
    });
  });

  it('returns the new parent and children when an item is removed', () => {
    const oldTree: NodeModel<ContentItemTreeItem>[] = [
      mockNode(1, null, [2, 3]),
      mockNode(2, 1),
      mockNode(3, 1)
    ];
    const newTree: NodeModel<ContentItemTreeItem>[] = [mockNode(1, null, [2]), mockNode(2, 1)];

    const result: ChangeResult | null = findChangedParent(oldTree, newTree);

    expect(result).toEqual({
      newParentId: 1,
      newParentChildren: [2]
    });
  });

  it('handles multiple changes and returns the first one', () => {
    const oldTree: NodeModel<ContentItemTreeItem>[] = [
      mockNode(1, null, [2, 3]),
      mockNode(2, 1),
      mockNode(3, 2)
    ];
    const newTree: NodeModel<ContentItemTreeItem>[] = [
      mockNode(1, null, [4, 3]),
      mockNode(4, 1),
      mockNode(3, 2)
    ];

    const result: ChangeResult | null = findChangedParent(oldTree, newTree);

    expect(result).toEqual({
      newParentId: 1,
      newParentChildren: [4, 3]
    });
  });

  it('returns null when there are no changes in an empty tree', () => {
    const oldTree: NodeModel<ContentItemTreeItem>[] = [];
    const newTree: NodeModel<ContentItemTreeItem>[] = [];

    const result: ChangeResult | null = findChangedParent(oldTree, newTree);

    expect(result).toBeNull();
  });
});

describe('findChangedParents', () => {
  it('returns null when there are no changes', () => {
    const oldTree: NodeModel<ContentItemTreeItem>[] = [mockNode(1, null), mockNode(2, 1)];
    const newTree: NodeModel<ContentItemTreeItem>[] = [mockNode(1, null), mockNode(2, 1)];

    const result: ChangeResult | null = findChangedParents(oldTree, newTree);

    expect(result).toBeNull();
  });

  it('returns the new parent and children when an item is added', () => {
    const oldTree: NodeModel<ContentItemTreeItem>[] = [mockNode(1, null)];
    const newTree: NodeModel<ContentItemTreeItem>[] = [mockNode(1, null, [2]), mockNode(2, 1, [3])];

    const result: ChangeResult | null = findChangedParents(oldTree, newTree);

    expect(result).toEqual({
      newParentId: 1,
      newParentChildren: [2],
      oldParentId: undefined,
      oldParentChildren: []
    });
  });

  it('handles parent change', () => {
    const oldTree: NodeModel<ContentItemTreeItem>[] = [
      mockNode(1, null, [2, 4]),
      mockNode(2, 1, [3]),
      mockNode(3, 2),
      mockNode(4, 1)
    ];
    const newTree: NodeModel<ContentItemTreeItem>[] = [
      mockNode(1, null, [2]),
      mockNode(2, 1, [3, 4]),
      mockNode(3, 2),
      mockNode(4, 2)
    ];

    const result: ChangeResult | null = findChangedParents(oldTree, newTree);

    expect(result).toEqual({
      newParentId: 2,
      newParentChildren: [3, 4],
      oldParentId: 1,
      oldParentChildren: [2]
    });
  });

  it('handles order change', () => {
    const oldTree: NodeModel<ContentItemTreeItem>[] = [
      mockNode(1, null, [2, 3]),
      mockNode(2, 1),
      mockNode(3, 1)
    ];
    const newTree: NodeModel<ContentItemTreeItem>[] = [
      mockNode(1, null, [3, 2]),
      mockNode(3, 1),
      mockNode(2, 1)
    ];

    const result: ChangeResult | null = findChangedParents(oldTree, newTree);

    expect(result).toEqual({
      newParentId: 1,
      newParentChildren: [3, 2]
    });
  });

  it('returns null when there are no changes in an empty tree', () => {
    const oldTree: NodeModel<ContentItemTreeItem>[] = [];
    const newTree: NodeModel<ContentItemTreeItem>[] = [];

    const result: ChangeResult | null = findChangedParents(oldTree, newTree);

    expect(result).toBeNull();
  });
});

describe('mapToTree', () => {
  const mockTreeItemProps: TreeItemProps = {
    createContentItem: { mutateAsync: jest.fn() } as unknown as CreateContentItemMutation,
    setOpenRenameModal: jest.fn(),
    setOpenDeleteModal: jest.fn()
  };

  const mockPathname = '/report/123';

  const mockContentItems: ContentItem[] = [
    {
      id: '1',
      createdAt: 123456789,
      updatedAt: 123456789,
      deletedAt: null,
      children: ['2', '3'],
      workspaceId: 'workspace1',
      description: 'Description 1',
      specs: {} as AdBreakdownModelValue,
      isRoot: true,
      isFolder: true,
      name: 'Folder 1',
      icon: 'folder-icon',
      publicKey: null,
      published: false
    },
    {
      id: '2',
      createdAt: 123456789,
      updatedAt: 123456789,
      deletedAt: null,
      children: [],
      workspaceId: 'workspace1',
      description: 'Description 2',
      specs: {} as AdBreakdownModelValue,
      isRoot: false,
      isFolder: false,
      name: 'File 1',
      icon: 'file-icon',
      publicKey: null,
      published: false
    },
    {
      id: '3',
      createdAt: 123456789,
      updatedAt: 123456789,
      deletedAt: null,
      children: [],
      workspaceId: 'workspace1',
      description: 'Description 3',
      specs: {} as AdBreakdownModelValue,
      isRoot: false,
      isFolder: false,
      name: 'File 2',
      icon: 'file-icon',
      publicKey: null,
      published: false
    }
  ];

  it('should map content items to tree nodes correctly', () => {
    const result = mapToTree(mockTreeItemProps, mockPathname, mockContentItems);

    expect(result).toEqual(tree);

    expect(mockTreeItemProps.createContentItem.mutateAsync).not.toHaveBeenCalled();
  });
});

describe('getInitialOpen', () => {
  it('returns an array with initial open nodes', () => {
    const selectedNodeId = '3';
    const rootId = '0';
    const result = getInitialOpen(tree, selectedNodeId, rootId);

    expect(result).toEqual(['1']);
  });

  it('returns an empty array with no initial open nodes', () => {
    const selectedNodeId = 'root';
    const rootId = 'root';
    const result = getInitialOpen(tree, selectedNodeId, rootId);

    expect(result).toEqual([]);
  });

  it('returns an empty array with invalid selectedNodeId', () => {
    const selectedNodeId = 'nonExistentNode';
    const rootId = 'root';
    const result = getInitialOpen(tree, selectedNodeId, rootId);

    expect(result).toEqual([]);
  });
});
