import { Header, SortDirection } from '@tanstack/react-table';
import React from 'react';
import { classNames } from '#/packages/ui';
import { ColResizer } from '#/src/components/visualizations/AdBreakdownTable/ColResizer';
import { ColSorter } from '#/src/components/visualizations/AdBreakdownTable/ColSorter';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

export type THProps = React.ComponentProps<'th'> &
  Pick<TableProps, 'isLoading' | 'showHeaderPlaceholder'> & {
    header?: Header<AdBreakdownResult['result'], unknown>;
    isResizing: boolean;
    canSort: boolean;
    isSorted: false | SortDirection;
    isLast: boolean;
    width: number;
  };

export const TH: React.FC<THProps> = React.memo((props) => {
  const {
    header,
    width,
    isLast,
    isLoading,
    showHeaderPlaceholder,
    isResizing,
    canSort,
    isSorted,
    ...rest
  } = props;

  return (
    <th
      {...rest}
      style={{ width }}
      className={classNames(
        rest.className,
        'bg-gray-50 text-gray-700 text-left p-0 text-xs font-semibold'
      )}
    >
      <div
        className={classNames(
          'group flex shrink h-10 items-center',
          'border-b border-t border-r border-neutral-200',
          isLast ? 'rounded-br' : ''
        )}
      >
        <div
          className={classNames(
            'flex items-center w-full truncate gap-1 h-full px-3',
            canSort && 'cursor-pointer select-none'
          )}
        >
          {props.children}
          {showHeaderPlaceholder || !header || isResizing ? null : (
            <ColSorter
              isDisabled={isLoading}
              sortDir={isSorted}
              onClick={header.column.getToggleSortingHandler()}
            />
          )}
        </div>
        {isLast || !header ? null : (
          <ColResizer isResizing={isResizing} onResize={header.getResizeHandler()} />
        )}
      </div>
    </th>
  );
});
