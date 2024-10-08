'use client';

import React, { useContext, useId } from 'react';
import { GridList, Key, isTextDropItem, useDragAndDrop } from 'react-aria-components';
import { classNames } from '#/packages/ui';
import { BoardCell } from '#/src/components/Collection/Board/BoardCell/BoardCell';
import { BoardContext } from '#/src/components/Collection/Board/BoardContext/BoardContext';
import styles from '#/src/components/Collection/Board/BoardPlaceholder/placeholder.module.css';
import { IBoardCell, IBoardItem } from '#/src/components/Collection/Board/types';
import { columnsBase } from '#/src/components/Collection/constants';
import { insertRow } from '#/src/components/Collection/utils/insertRow';

export const BoardPlaceholder = React.forwardRef<
  HTMLDivElement,
  Omit<React.ComponentProps<'div'>, 'onChange' | 'id'> & {
    id: Key;
    position: 'before' | 'after';
  }
>((props, ref) => {
  const { id, position, className, ...rest } = props;

  const { tree } = useContext(BoardContext);

  const { dragAndDropHooks } = useDragAndDrop({
    async onInsert(e) {
      const items = await Promise.all(
        e.items.filter(isTextDropItem).map(
          async (item) =>
            ({
              ...JSON.parse(await item.getText('chart/data')),
              ratio: columnsBase
            }) as IBoardCell
        )
      );

      insertRow?.(tree, id, { cells: items }, position);
    }
  });

  return (
    <div ref={ref} className={classNames(styles.placeholder, className)} {...rest}>
      <GridList
        className={styles.placeholder__row}
        aria-label={props['aria-label'] || 'Placeholder'}
        items={[{ id: useId(), ratio: columnsBase }]}
        dragAndDropHooks={dragAndDropHooks}
      >
        {(item) => <BoardCell cell={item} placeholder />}
      </GridList>
    </div>
  );
});
