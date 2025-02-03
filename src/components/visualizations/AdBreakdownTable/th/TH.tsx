import { Header, SortDirection } from '@tanstack/react-table';
import React from 'react';
import { NOT_MEASURABLE_MODEL_FIELDS } from '#/packages/model-field/constants/modelFields';
import { classNames } from '#/packages/ui';
import { ColExpander } from '#/src/components/visualizations/AdBreakdownTable/th/ColExpander';
import { ColResizer } from '#/src/components/visualizations/AdBreakdownTable/th/ColResizer';
import { ColSorter } from '#/src/components/visualizations/AdBreakdownTable/th/ColSorter';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

export type THProps = React.ComponentProps<'th'> &
  Pick<TableProps, 'isLoading' | 'showHeaderPlaceholder'> & {
    header?: Header<AdBreakdownResult['result'], unknown>;
    isResizing: boolean;
    canSort: boolean;
    isSorted: false | SortDirection;
    isLast: boolean;
    isLastRow: boolean;
    width: number;
  };

export const TH: React.FC<THProps> = React.forwardRef((props, ref) => {
  const {
    header,
    width,
    isLast,
    isLastRow,
    isLoading,
    showHeaderPlaceholder,
    isResizing,
    canSort,
    isSorted,
    style,
    compared,
    setCompared,
    ...rest
  } = props;

  return (
    <th
      {...rest}
      ref={ref}
      style={{ width, ...style }}
      className={classNames(
        rest.className,
        'bg-neutral-10 text-gray-700 text-left p-0 text-xs font-medium'
      )}
    >
      <div
        className={classNames(
          'group flex shrink h-10 items-center',
          'border-b border-r border-dark-100',
          header?.depth === 1 ? 'border-t' : '',
          isLastRow && isLast ? 'rounded-br ' : ''
        )}
      >
        <div
          className={classNames(
            'flex items-center w-full truncate gap-1 h-full px-3',
            canSort && 'cursor-pointer select-none'
          )}
        >
          {props.children}
          {showHeaderPlaceholder ||
          !header ||
          header.isPlaceholder ||
          isResizing ||
          !canSort ? null : (
            <ColSorter
              isDisabled={isLoading}
              sortDir={isSorted}
              onClick={header.column.getToggleSortingHandler()}
            />
          )}
          {setCompared && !NOT_MEASURABLE_MODEL_FIELDS.includes(header?.column.id) ? (
            <ColExpander compared={compared} setCompared={setCompared} />
          ) : null}
        </div>
        {isLast || !header ? null : (
          <ColResizer isResizing={isResizing} onResize={header.getResizeHandler()} />
        )}
      </div>
    </th>
  );
});
