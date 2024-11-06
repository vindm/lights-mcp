import React, { useContext } from 'react';
import { classNames } from '#/packages/ui';
import { BoardContext } from '#/src/components/Collection/Board/BoardContext/BoardContext';
import { minRatio } from '#/src/components/Collection/Board/BoardRow/useRowItems';
import { IBoardItem } from '#/src/components/Collection/Board/types';
import { columnsBase } from '#/src/components/Collection/constants';

export const BoardRowRatioMarkers: React.FC<{
  items: IBoardItem[];
  resizingCellRatio?: number | null;
}> = (props) => {
  const { items, resizingCellRatio, className } = props;
  const { resizingCellKey } = useContext(BoardContext);

  const resizingItemIndex = items.findIndex((item) => item.id === resizingCellKey);

  const min = (resizingItemIndex + 1) * minRatio;
  const max = columnsBase - minRatio * (items.length - 1 - resizingItemIndex);

  return (
    <div
      className={classNames(
        'absolute z-40 -translate-y-full h-6 flex justify-between items-center pointer-events-none',
        'translate-x-3 -left-7 -right-1',
        className
      )}
    >
      {new Array(columnsBase + 1).fill('').map((_, ratio) => (
        <div
          key={ratio}
          className={classNames(
            'w-2 h-2 rounded-full bg-primary-500 transition-opacity',
            resizingItemIndex < 0 || ratio < min || ratio > max
              ? 'opacity-0 delay-250 duration-300'
              : ratio !== resizingCellRatio
                ? 'opacity-30'
                : 'opacity-80'
          )}
        />
      ))}
    </div>
  );
};
