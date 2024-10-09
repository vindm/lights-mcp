import React, { createContext } from 'react';
import { Key } from 'react-aria-components';
import { TreeData } from 'react-stately';
import { CreateContentItemArgs } from '#/packages/content-items/hooks/useCreateContentItems';
import { IBoardRow } from '#/src/components/Collection/Board/types';

export type IBoardContext = {
  tree: TreeData<IBoardRow>;

  draggingKeys: Key[] | null;
  setDraggingKeys?: React.Dispatch<React.SetStateAction<Key[] | null>>;

  resizingCellKey: Key | null;
  setResizingCellKey?: React.Dispatch<React.SetStateAction<Key | null>>;

  resizingRowKey: Key | null;
  setResizingRowKey?: React.Dispatch<React.SetStateAction<Key | null>>;

  publicMode?: boolean;
  disabled?: boolean;

  boardId?: string;
  createItem: (args: CreateContentItemArgs) => Promise<any>;
  isItemCreating?: boolean;
  forceShowPublicStatus?: boolean;
};

export const BoardContext = createContext<IBoardContext>(null);

export const BoardContextProvider: React.FC<IBoardContext & { children: React.ReactNode }> = ({
  children,
  ...props
}) => {
  return <BoardContext.Provider value={props}>{children}</BoardContext.Provider>;
};
