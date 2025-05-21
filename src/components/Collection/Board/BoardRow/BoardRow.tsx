'use client';

import { useComposedRefs } from '@radix-ui/react-compose-refs';
import { useInView } from 'framer-motion';
import React, { useContext, useRef } from 'react';
import { GridList, Key } from 'react-aria-components';
import { classNames } from '#/packages/ui';
import { BoardCell, IBoardCellRender } from '#/src/components/Collection/Board/BoardCell/BoardCell';
import { BoardContext } from '#/src/components/Collection/Board/BoardContext/BoardContext';
import { BoardRowRatioMarkers } from '#/src/components/Collection/Board/BoardRow/BoardRowRatioMarkers';
import { useBoardRow } from '#/src/components/Collection/Board/BoardRow/useBoardRow';
import { useRowItems } from '#/src/components/Collection/Board/BoardRow/useRowItems';
import styles from './BoardRow.module.css';
import { AddReport } from '../AddReport';

export const BoardRow = React.forwardRef<
  HTMLDivElement | null,
  {
    id: Key;
    index: number;
    width: number;
    height?: number;
    staticHeight?: number;
    'aria-label': string;
    getItemData?: (cellId: Key) => any;
    renderItem?: IBoardCellRender;
    boardId?: string;
  }
>((props, ref) => {
  const { id, index, width, height, staticHeight, getItemData, renderItem, boardId } = props;

  const { resizingCellKey, resizingRowKey, disabled } = useContext(BoardContext);

  const elemRef = useRef<HTMLDivElement>(null);
  const finalRef = useComposedRefs(elemRef, ref);

  const inView = useInView(elemRef, { once: true });
  const { dragAndDropHooks } = useBoardRow({});

  const { items, resizingCellRatio, placeholderItems } = useRowItems({
    id,
    width,
    height: staticHeight,
    getItemData,
    renderItem
  });

  return (
    <div
      className={classNames(
        'relative',
        resizingCellKey && items.some((item) => item.id === resizingCellKey) ? '-mt-6 pt-6' : ''
      )}
    >
      <BoardRowRatioMarkers items={items} resizingCellRatio={resizingCellRatio} />
      <div className='flex flex-row group gap-2'>
        {disabled ? null : (
          <div className='-ml-10 pl-2 w-8' style={{ height: `${height}px` }}>
            <AddReport boardId={boardId} childIdAfter={items[0].id} />
          </div>
        )}

        <GridList
          ref={finalRef}
          style={{ height: `${height || 460}px` }}
          className={classNames(
            styles.row,
            resizingCellKey || resizingRowKey ? styles.row_resizing : '',
            'max-lg:flex-col max-lg:!h-auto'
          )}
          layout={'grid'}
          aria-label={props['aria-label'] || 'Reports list'}
          dragAndDropHooks={disabled ? undefined : dragAndDropHooks}
          items={inView || index < 3 ? items : placeholderItems}
          dependencies={[disabled, width, id, width, staticHeight, getItemData, renderItem, items]}
        >
          {(cell) => <BoardCell cell={cell} disabled={disabled} />}
        </GridList>
      </div>
      <BoardRowRatioMarkers
        items={items}
        resizingCellRatio={resizingCellRatio}
        className={'bottom-0 translate-y-full'}
      />
    </div>
  );
});
