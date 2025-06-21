'use client';
import React from 'react';
import { GridListItem } from 'react-aria-components';
import { isTextContentItem } from '#/packages/content-item';
import { ResizeHandler, Skeleton, classNames } from '#/packages/ui';
import { useMobileDetect } from '#/packages/ui/src/hooks/useMobileDetect';
import cellStyles from '#/src/components/Collection/Board/BoardCell/cell.module.css';
import { useResizableBoardCell } from '#/src/components/Collection/Board/BoardCell/useResizableBoardCell';
import { IBoardItem } from '#/src/components/Collection/Board/types';
import { columnsBase } from '#/src/components/Collection/constants';
import { usePageMainSize } from '#/src/components/Page/PageLayout/usePageMainSize';

export type IBoardCellRender = (cell: IBoardItem) => React.ReactNode;

export const BoardCell: React.FC<{
  cell: IBoardItem;
  disabled?: boolean;
}> = (props) => {
  const { cell, disabled, placeholder } = props;
  const { data, ratio, width, ratioWidth, gap, render, resizingCellKey, isLast } = cell;

  const { ref, handlerRef, handleHandlerMouseDown } = useResizableBoardCell({ cell });
  const { width: mobileWidth } = usePageMainSize();
  const isMobile = useMobileDetect('(max-width: 1024px)');

  const itemId = data?.id;
  const isResizing = resizingCellKey === itemId;

  const defaultWrapperWidth = `calc(${(ratio / columnsBase) * 100}% - ${gap || 0}px)`;
  const cellWidth = ratioWidth ? Math.max(200, ratioWidth >= 0 ? ratioWidth - 2 : ratioWidth) : 0;

  return (
    <GridListItem
      id={cell.id}
      textValue={data?.name || cell.id}
      className={classNames(
        cellStyles.cell,
        isResizing && cellStyles.cell_resizing,
        'max-lg:!w-full',
        isTextContentItem(data) && '!border-none'
      )}
      style={{
        width: width ? `${width}px` : defaultWrapperWidth
      }}
    >
      <div
        ref={ref}
        className={classNames(
          cellStyles.cell__content,
          'overflow-hidden flex flex-1 w-full h-full'
        )}
      >
        {(!data && !placeholder) || data?.isLoading || data?.temp ? (
          <Skeleton wFull hFull />
        ) : data && render ? (
          render({
            ...cell,
            width: isMobile ? mobileWidth - 12 : cellWidth,
            isResizing
          } as IBoardItem)
        ) : null}
      </div>
      {!disabled && !isLast && data && handleHandlerMouseDown ? (
        <ResizeHandler
          ref={handlerRef}
          isResizing={isResizing}
          orientation={'horizontal'}
          className={cellStyles.cell__resizer}
          onPointerDown={handleHandlerMouseDown}
        />
      ) : null}
    </GridListItem>
  );
};
