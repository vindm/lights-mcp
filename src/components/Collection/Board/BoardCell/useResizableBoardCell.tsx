import { useCallback, useContext } from 'react';
import { useResizableElement } from '#/packages/ui';
import { BoardContext } from '#/src/components/Collection/Board/BoardContext/BoardContext';
import { IBoardItem } from '#/src/components/Collection/Board/types';
import { columnsGap } from '#/src/components/Collection/constants';

export const useResizableBoardCell = (props: { cell: IBoardItem }) => {
  const { cell } = props;
  const { data, width, onResizing, onStartResizing, onEndResizing } = cell;

  const { resizingCellKey } = useContext(BoardContext);

  const itemId = data?.id;
  const isResizing = resizingCellKey === itemId;

  const { ref, handlerRef, handleHandlerPointerDown } = useResizableElement({
    offset: -columnsGap / 2,
    isDynamicPosition: true,
    enabled: width > 0 && (!resizingCellKey || isResizing),
    defaultValue: width,
    orientation: 'horizontal',
    direction: 'right',
    onStart: useCallback(() => onStartResizing(itemId), [itemId, onStartResizing]),
    onEnd: useCallback(() => onEndResizing(itemId), [itemId, onEndResizing]),
    onResize: (value: number) => onResizing?.(itemId, value)
  });

  return { ref, handlerRef, handleHandlerMouseDown: handleHandlerPointerDown };
};
