import { SortableContext, horizontalListSortingStrategy } from '@dnd-kit/sortable';
import { HeaderGroup } from '@tanstack/react-table';
import React, { forwardRef, useContext, useMemo } from 'react';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { AdBreakdownTableContext } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTableContext';
import { FirstTH } from '#/src/components/visualizations/AdBreakdownTable/th/FirstTH';
import { SecondTH } from '#/src/components/visualizations/AdBreakdownTable/th/SecondTH';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { ColumnMeta, getHeaderSize } from '#/src/components/visualizations/AdBreakdownTable/utils';

export const TableHeader: React.FC<
  React.ComponentProps<'thead'> &
    Pick<TableProps, 'width' | 'isLoading' | 'showHeaderPlaceholder'> & {
      headerGroups: HeaderGroup<AdBreakdownResult['result']>[];
      columnOrder: string[];
    }
> = forwardRef((props, ref) => {
  const {
    width,
    isLoading,
    headerGroups,
    showHeaderPlaceholder,
    columnOrder,
    disableUI,
    sortConfig,
    ...rest
  } = props;

  const { id, withCompare, breakdowns } = useContext(AdBreakdownTableContext);

  const tableBreakdowns = useMemo(
    () => (breakdowns?.length === 0 ? [Breakdown.NONE] : breakdowns),
    [breakdowns]
  );

  return (
    <thead
      {...rest}
      ref={ref}
      data-testid={`table-header`}
      className={'block sticky top-0 w-full z-20 overflow-x-auto no-scrollbar pr-4 lg:pr-10'}
    >
      {headerGroups.map((headerGroup, headerGroupIndex) => (
        <tr key={headerGroup.id} className={'flex w-fit'}>
          <SortableContext items={columnOrder} strategy={horizontalListSortingStrategy}>
            {headerGroup.headers.map((header, headerIndex, headers) => {
              const thProps = {
                header: showHeaderPlaceholder ? undefined : header,
                width: getHeaderSize(headerIndex, headerGroup.headers, width),
                colSpan: header.colSpan,
                rowSpan: header.rowSpan,
                isLast: headerIndex === headerGroup.headers.length - 1,
                isLastRow: headerGroupIndex === headerGroups.length - 1,
                isLoading,
                showHeaderPlaceholder,
                canSort: header?.column.getCanSort() && !header.id.includes('_prev'),
                isSorted: header?.column.getIsSorted(),
                isResizing: header?.column.getIsResizing(),
                disableUI,
                sortConfig
              };

              const isMain = !withCompare || header?.depth === 1;
              const meta = header.column.columnDef.meta as ColumnMeta;

              const left =
                headerIndex === 0
                  ? 0
                  : headers
                      .slice(0, headerIndex)
                      .reduce((acc, header) => acc + header.getSize() || 0, 0);

              return tableBreakdowns.some((breakdown) =>
                typeof breakdown === 'string'
                  ? header.id === breakdown
                  : header.id === breakdown.propertyName
              ) ? (
                <FirstTH
                  key={header.id}
                  {...thProps}
                  isFirst={headerIndex === 0}
                  sticky={!disableUI && headerIndex === 0}
                  left={left}
                  expanded={meta.expanded}
                  setExpanded={meta.setExpanded}
                >
                  {header.isPlaceholder ? null : (header.column.columnDef.header as string)}
                </FirstTH>
              ) : (
                <SecondTH
                  key={header.id}
                  isStatic={!isMain || header.isPlaceholder}
                  {...thProps}
                  tableId={id}
                  tip={meta?.tip}
                  color={meta.color}
                  isOverLimit={meta.isOverLimit}
                  isSelectionAllowed={meta.isSelectionAllowed}
                  selected={meta.selected}
                  onSelected={meta.onSelected}
                  expanded={meta.expanded}
                  setExpanded={isMain ? meta.setExpanded : null}
                >
                  {header.isPlaceholder ? null : (header.column.columnDef.header as string)}
                </SecondTH>
              );
            })}
          </SortableContext>
        </tr>
      ))}
    </thead>
  );
});
