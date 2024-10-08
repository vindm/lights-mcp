import React from 'react';
import { Key } from 'react-aria-components';
import { TreeData } from 'react-stately';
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
};

export const BoardContext = React.createContext<IBoardContext>(null);

export const BoardContextProvider = ({ children, ...props }) => {
  return <BoardContext.Provider value={props}>{children}</BoardContext.Provider>;
};
