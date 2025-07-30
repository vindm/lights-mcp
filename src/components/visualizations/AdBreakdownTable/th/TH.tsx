import { Header, SortDirection } from '@tanstack/react-table';
import React from 'react';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { classNames } from '#/packages/ui';
import { ColExpander } from '#/src/components/visualizations/AdBreakdownTable/th/ColExpander';
import { ColResizer } from '#/src/components/visualizations/AdBreakdownTable/th/ColResizer';
import { ColSorter } from '#/src/components/visualizations/AdBreakdownTable/th/ColSorter';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';

export type THProps = React.ComponentProps<'th'> &
  Pick<TableProps, 'isLoading' | 'showHeaderPlaceholder'> & {
    header?: Header<AdBreakdownResult['result'], unknown>;
    isResizing: boolean;
    canSort: boolean;
    isSorted: false | SortDirection;
    isLast: boolean;
    isLastRow: boolean;
    width: number;
    expanded?: boolean;
    setExpanded?: (expanded: boolean) => void;
  };

export const TH: React.FC<THProps> = React.memo(
  React.forwardRef((props, ref) => {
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
      expanded,
      setExpanded,
      disableUI,
      onSortClick = header?.column.getToggleSortingHandler(),
      onResize = header?.getResizeHandler(),
      ...rest
    } = props;

    const cantSort =
      showHeaderPlaceholder ||
      !header ||
      header.isPlaceholder ||
      isResizing ||
      !canSort ||
      disableUI;

    const cantResize = isLast || !header || disableUI;

    return (
      <th
        {...rest}
        ref={ref}
        style={{ width, ...style }}
        className={classNames(
          rest.className,
          'relative bg-neutral-10 text-gray-700 text-left p-0 text-xs font-medium'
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
            {cantSort || !onSortClick ? null : (
              <ColSorter
                isDisabled={isLoading}
                sortDir={isSorted}
                onClick={onSortClick}
                data-th-id={header?.id}
              />
            )}
            {setExpanded ? <ColExpander expanded={expanded} setExpanded={setExpanded} /> : null}
          </div>
          {cantResize || !onResize ? null : (
            <ColResizer isResizing={isResizing} onResize={onResize} />
          )}
        </div>
      </th>
    );
  })
);
