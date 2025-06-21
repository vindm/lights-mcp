'use client';
import React, { useCallback, useContext } from 'react';
import { Key } from 'react-aria-components';
import { ResizeHandler, classNames, useResizableElement } from '#/packages/ui';
import { AddReport } from '#/src/components/Collection/Board/AddReport';
import styles from '#/src/components/Collection/Board/Board/board.module.css';
import { IBoardCellRender } from '#/src/components/Collection/Board/BoardCell/BoardCell';
import { BoardContext } from '#/src/components/Collection/Board/BoardContext/BoardContext';
import { BoardPlaceholder } from '#/src/components/Collection/Board/BoardPlaceholder/BoardPlaceholder';
import { BoardRow } from '#/src/components/Collection/Board/BoardRow/BoardRow';
import { columnsGap } from '#/src/components/Collection/constants';
import { resizeRow } from '#/src/components/Collection/utils/resizeRow';

const MIN_HEIGHT_TEXT = 50;

export const Board: React.FC<{
  boardId: string;
  width: number;
  className?: string;
  getItemData?: (id: Key) => any;
  renderItem?: IBoardCellRender;
}> = (props) => {
  const { boardId, width, className, getItemData, renderItem } = props;
  const { tree, disabled } = useContext(BoardContext);

  return (
    <div className={classNames('flex flex-col', className)}>
      {tree.items?.map((row, i) => {
        return row?.key ? (
          <BoardChunk
            boardId={boardId}
            key={row.key}
            id={row.key}
            index={i}
            width={width}
            renderItem={renderItem}
            getItemData={getItemData}
          />
        ) : null;
      })}
      {disabled ? null : <AddReport boardId={boardId} />}
    </div>
  );
};

const BoardChunk: React.FC<{
  id: Key;
  index: number;
  width: number;
  'aria-label'?: string;
  getItemData?: (id: Key) => any;
  renderItem?: IBoardCellRender;
  boardId: string | null;
}> = (props) => {
  const { id, index, width, getItemData, renderItem, boardId } = props;

  const { tree, draggingKeys, setResizingRowKey, disabled } = useContext(BoardContext);

  const row = tree.getItem(id);

  const {
    ref,
    handlerRef,
    value: height,
    staticValue: staticHeight,
    isResizing,
    handleHandlerPointerDown
  } = useResizableElement({
    offset: -columnsGap / 2,
    enabled: !disabled,
    minValue: row?.value.wholeRowIsText ? MIN_HEIGHT_TEXT : 300,
    defaultValue: row?.value.height || (row?.value.wholeRowIsText ? MIN_HEIGHT_TEXT : 400),
    maxValue: row?.value.wholeRowIsTable ? 1480 : 600,
    orientation: 'vertical',
    direction: 'bottom',
    onStart: useCallback(() => {
      setResizingRowKey?.(id);
    }, []),
    onEnd: useCallback(() => {
      setResizingRowKey?.(null);
    }, []),
    onChange: (value: number | null) => {
      if (value === 400) {
        value = null;
      }

      if (row.value.height !== value) {
        resizeRow(tree, id, value);
      }
    }
  });

  return (
    <div className={classNames(styles.board__chunk, isResizing && styles.board__chunk_resizing)}>
      {index === 0 ? <BoardPlaceholder id={id} position={'before'} /> : null}
      {!row || row.value.hidden ? null : (
        <>
          <BoardRow
            id={id}
            ref={ref}
            width={width || 0}
            height={height}
            index={index}
            staticHeight={staticHeight}
            aria-label={props['aria-label'] || 'Grid list'}
            getItemData={getItemData}
            renderItem={renderItem}
            boardId={boardId}
          />
          <BoardPlaceholder id={id} position={'after'} />
          {!draggingKeys && !disabled ? (
            <ResizeHandler
              key={'resizer'}
              ref={handlerRef}
              isResizing={isResizing}
              orientation={'vertical'}
              className={classNames(
                styles.board__chunkResizer,
                isResizing && styles.board__chunkResizer_resizing
              )}
              onPointerDown={handleHandlerPointerDown}
            />
          ) : null}
        </>
      )}
    </div>
  );
};
