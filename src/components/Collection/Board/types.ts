import { Key } from 'react-aria-components';
import { IBoardCellRender } from '#/src/components/Collection/Board/BoardCell/BoardCell';
import { AdBreakdownSpecs, AdBreakdownSpecsLayoutMode } from '#/src/types/AdBreakdownModel';

export type IBoardCell = {
  id: string;
  ratio: number;
  type?: string;
  mode?: AdBreakdownSpecsLayoutMode;
};

export type IBoardRow = {
  id: string;
  height: number | null;
  hidden: boolean;
  cells: IBoardCell[];
  wholeRowIsTable: boolean;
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
