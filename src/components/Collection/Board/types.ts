import { Key } from 'react-aria-components';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsLayoutMode
} from '#/packages/model/types/AdBreakdownModel';
import { IBoardCellRender } from '#/src/components/Collection/Board/BoardCell/BoardCell';

export type IBoardCell = {
  id: string;
  ratio: number;
  type?: string;
  mode?: AdBreakdownSpecsLayoutMode;
  isText?: boolean;
};

export type IBoardRow = {
  id: string;
  height: number | null;
  hidden: boolean;
  cells: IBoardCell[];
  wholeRowIsTable: boolean;
  wholeRowIsText: boolean;
};

export type IBoardItem = IBoardCell & {
  width?: number;
  height?: number;
  gap?: number;
  disabled?: boolean;
  data?: any & IBoardItemData;
  render?: IBoardCellRender;
  isResizing?: boolean;
  ratioWidth: number;
  resizingCellKey: Key | null;
  isLast: boolean;
  onStartResizing: (id: Key) => void;
  onResizing: (id: Key, width: number) => void;
  onEndResizing: (id: Key) => void;
};
export type IBoardItemData = { id: string; isFolder: boolean; specs: AdBreakdownSpecs };
