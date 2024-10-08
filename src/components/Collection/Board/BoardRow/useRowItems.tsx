import { TreeNode } from '@react-stately/data';
import { useCallback, useContext, useMemo } from 'react';
import { Key } from 'react-aria-components';
import { IBoardCellRender } from '#/src/components/Collection/Board/BoardCell/BoardCell';
import { BoardContext } from '#/src/components/Collection/Board/BoardContext/BoardContext';
import { useBoardCellWidths } from '#/src/components/Collection/Board/BoardRow/useBoardCellWidths/useBoardCellWidths';
import { IBoardCell, IBoardItem, IBoardRow } from '#/src/components/Collection/Board/types';
import { calcGap } from '#/src/components/Collection/Board/utils/calcGap';
import { calcResizingRatio } from '#/src/components/Collection/Board/utils/calcResizingRatio';
import { calcWidthByRatio } from '#/src/components/Collection/Board/utils/calcWidthByRatio';
import { normalizeRatios } from '#/src/components/Collection/Board/utils/normalizeRatios/normalizeRatios';
import { resizeCells } from '#/src/components/Collection/Board/utils/resizeCells';
import { columnsBase } from '#/src/components/Collection/constants';

export const minRatio = 3;

export const useRowItems = (props: {
  id: Key;
  width: number;
  height?: number;
  getItemData?: (cellId: Key) => any;
  renderItem?: IBoardCellRender;
}) => {
  const { id, width: rowWidth, height: rowHeight, getItemData, renderItem } = props;

  const { tree, resizingRowKey, resizingCellKey, setResizingCellKey } = useContext(BoardContext);

  const row: TreeNode<IBoardRow> = tree.getItem(id);

  const cells = useMemo<IBoardCell[]>(() => {
    const cells = row.children
      .map((child) => tree.getItem(child.key)?.value as IBoardCell)
      .filter(Boolean);

    const nextRatios = normalizeRatios(
      cells.map((cell) => cell.ratio),
      { base: columnsBase, min: minRatio }
    );

    return cells.map((child, i) => ({ ...child, ratio: nextRatios[i] }));
  }, [row.children, tree]);

  const gap: number = calcGap(cells);
  const { cellWidths, handleCellResize, handleCellResizeEnd } = useBoardCellWidths({
    pageWidth: rowWidth,
    gap,
    cells,
    onChange: useCallback(
      (ratios) => {
        return resizeCells(tree, id, ratios);
      },
      [id, tree]
    )
  });

  const items = useMemo<Partial<IBoardItem>[]>(() => {
    const nextRatios = normalizeRatios(
      cells.map((cell) => cell.ratio),
      { base: columnsBase, min: minRatio }
    );

    return cells.map((item, index) => {
      const ratio = nextRatios[index];

      return {
        ...item,
        index,
        gap,
        ratio,
        isLast: index === cells.length - 1,
        ratioWidth: calcWidthByRatio(ratio, rowWidth, gap),
        width: cellWidths[item.id],
        height: rowHeight,
        data: getItemData?.(item.id),
        render: renderItem
      };
    });
  }, [cells, cellWidths, rowHeight, gap, getItemData, renderItem]);

  const placeholderItems = useMemo<IBoardItem[]>(
    () =>
      items.map(
        (cell) =>
          ({
            ...cell,
            width: 0
          }) as IBoardItem
      ),
    [items]
  );

  const resizingCellRatio = calcResizingRatio(items, resizingCellKey, rowWidth, gap);

  const finalItems = useMemo<IBoardItem[]>(
    () =>
      items.map(
        (item) =>
          ({
            ...item,
            resizingCellKey,
            resizingRowKey,
            onResizing: handleCellResize,
            onStartResizing: (id: Key) => {
              setResizingCellKey?.(id);
            },
            onEndResizing: (id: Key) => {
              handleCellResizeEnd();
              setResizingCellKey?.((prev) => (prev === id ? null : prev));
            }
          }) as IBoardItem
      ),
    [
      items,
      handleCellResize,
      handleCellResizeEnd,
      resizingCellKey,
      resizingRowKey,
      setResizingCellKey
    ]
  );

  return {
    items: finalItems,
    placeholderItems,
    resizingCellRatio
  };
};
