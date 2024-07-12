import { HeaderGroup } from '@tanstack/react-table';
import React, { useCallback } from 'react';
import { Skeleton, Tooltip, classNames, useWhyDidYouUpdate } from '#/packages/ui';
import { MetricCard } from '#/src/components/metrics/MetricCard';
import { ColResizer } from '#/src/components/visualizations/AdBreakdownTable/ColResizer';
import { ColSorter } from '#/src/components/visualizations/AdBreakdownTable/ColSorter';
import { AllItemsSelectionCheckbox } from '#/src/components/visualizations/AdBreakdownTable/ItemSelectionCheckbox';
import { MeasurementSelectionCheckbox } from '#/src/components/visualizations/AdBreakdownTable/MeasurementSelectionCheckbox';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { ColumnMeta, getHeaderSize } from '#/src/components/visualizations/AdBreakdownTable/utils';
import { useSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { ColorScale } from '#/src/components/visualizations/utils';
import { NOT_MEASURABLE_MODEL_FIELDS } from '#/src/constants/modelFields';
import { AdBreakdownSpecsColumn, AxisAssignment } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

export const TableHeader: React.FC<
  React.ComponentProps<'thead'> &
    Pick<
      TableProps,
      | 'id'
      | 'width'
      | 'isLoading'
      | 'selectedColumns'
      | 'setSelectedColumns'
      | 'selectedColumnsLimit'
      | 'setAxisColumns'
      | 'getAxisColumns'
      | 'showHeaderPlaceholder'
    > & {
      headerGroups: HeaderGroup<AdBreakdownResult['result']>[];
      onAllRowsSelection;
      columnColorScale: ColorScale;
      selectedRowsCount: number;
      dataLength: number;
    }
> = React.forwardRef((props, ref) => {
  const {
    id,
    width,
    isLoading,
    headerGroups,
    selectedColumns,
    setSelectedColumns,
    selectedColumnsLimit,
    getAxisColumns,
    showHeaderPlaceholder,
    onAllRowsSelection,
    columnColorScale,
    selectedRowsCount,
    dataLength,
    ...rest
  } = props;

  const handleMeasurementSelection = useCallback(
    (id: string, isSelected: boolean) => {
      const selected = getAxisColumns(AxisAssignment.Y).map((c) => c.propertyName);

      setSelectedColumns(
        isSelected
          ? Array.from(new Set(selectedColumnsLimit === 1 ? [id, ...selected] : [...selected, id]))
          : selected.filter((it) => it !== id)
      );
    },
    [selectedColumnsLimit, getAxisColumns, setSelectedColumns]
  );

  const isSelectionAllowed =
    selectedColumns.length < (selectedColumnsLimit === 1 ? Infinity : selectedColumnsLimit);

  useWhyDidYouUpdate('TableHeader', {
    ...props,
    selectedColumns,
    setSelectedColumns
  });

  return (
    <thead
      {...rest}
      ref={ref}
      className={'block sticky top-0 w-full z-20 overflow-x-auto no-scrollbar pr-4 lg:pr-10'}
    >
      {headerGroups.map((headerGroup) => (
        <tr key={headerGroup.id} className={'flex w-fit '}>
          {headerGroup.headers.map((header, i) => {
            console.log(header.column.columnDef.header);

            return (
              <TH
                key={header.id}
                id={header.id}
                tableId={id}
                width={getHeaderSize(i, headerGroup.headers, width)}
                field={(header.column.columnDef.meta as ColumnMeta)?.field}
                tip={(header.column.columnDef.meta as ColumnMeta)?.tip}
                canSort={!showHeaderPlaceholder && header.column.getCanSort()}
                isSorted={!showHeaderPlaceholder && header.column.getIsSorted()}
                isResizing={!showHeaderPlaceholder && header.column.getIsResizing()}
                isFirst={i === 0}
                isLast={i === headerGroup.headers.length - 1}
                isLoading={isLoading}
                isSelectionAllowed={!showHeaderPlaceholder && isSelectionAllowed}
                selectedColumnsLimit={selectedColumnsLimit}
                showHeaderPlaceholder={showHeaderPlaceholder}
                columnColorScale={columnColorScale}
                selectedRowsCount={selectedRowsCount}
                dataLength={dataLength}
                selectedColumns={selectedColumns}
                onColumnSelection={handleMeasurementSelection}
                onAllRowsSelection={onAllRowsSelection}
                onSort={showHeaderPlaceholder ? undefined : header.column.getToggleSortingHandler()}
                onResize={showHeaderPlaceholder ? undefined : header.getResizeHandler()}
              >
                {header.column.columnDef.header}
              </TH>
            );
          })}
        </tr>
      ))}
    </thead>
  );
});

type THProps = React.ComponentProps<'th'> &
  Pick<
    TableProps,
    'isLoading' | 'selectedColumns' | 'selectedColumnsLimit' | 'showHeaderPlaceholder'
  > & {
    id: string;
    tableId: string;
    field?: ColumnMeta['field'];
    tip?: ColumnMeta['tip'];
    canSort: boolean;
    isSorted: string | boolean;
    isResizing: string | boolean;
    isLast: boolean;
    isFirst: boolean;
    isSelectionAllowed: boolean;
    width: number;
    dataLength: number;
    columnColorScale: ColorScale;
    selectedRowsCount: number;
    onColumnSelection;
    onAllRowsSelection;
    onSort?: ((event: unknown) => void) | undefined;
    onResize?: (width: number) => void;
  };

const TH: React.FC<THProps> = React.memo((props) => {
  const {
    id,
    tableId,
    field,
    tip,
    canSort,
    onSort,
    isSorted,
    isResizing,
    onResize,
    width,
    isLast,
    isFirst,
    isLoading,
    isSelectionAllowed,
    selectedColumnsLimit,
    showHeaderPlaceholder,
    columnColorScale,
    selectedRowsCount,
    dataLength,
    selectedColumns,
    onColumnSelection,
    onAllRowsSelection,
    ...rest
  } = props;

  const isFirstHeader = isFirst;
  const isLastHeader = isLast;

  const tipId = tip && `${tableId}-th-tooltip-${id}`;

  useWhyDidYouUpdate('TH', {
    ...props
  });

  return (
    <th
      {...rest}
      style={{ width }}
      className={classNames(
        rest.className,
        'bg-gray-50 text-gray-700',
        'text-left p-0 text-xs font-semibold',
        isFirstHeader ? 'sticky left-0 z-20' : 'relative'
      )}
    >
      <div
        className={classNames(
          'group flex shrink h-10 items-center',
          'border-b border-t border-r border-neutral-2',
          isLastHeader ? 'rounded-br' : '',
          isFirstHeader ? 'border-l rounded-bl' : ''
        )}
      >
        <div
          className={classNames(
            'flex items-center w-full truncate gap-1 h-full px-3',
            canSort && 'cursor-pointer select-none'
          )}
          // onClick={onSort}
        >
          {isFirstHeader ? (
            <AllItemsSelectionCheckbox
              isLoading={isLoading || showHeaderPlaceholder}
              field={field}
              itemsCount={Math.min(dataLength, selectedRowsCount || 0)}
              onChange={onAllRowsSelection}
            />
          ) : (
            <div
              className={'flex grow shrink truncate items-center gap-x-2 h-full'}
              data-tooltip-id={isSelectionAllowed ? tipId : undefined}
            >
              {NOT_MEASURABLE_MODEL_FIELDS.includes(id) ? (
                <div
                  key={selectedColumns.includes(id) ? 'selected' : 'not-selected'}
                  className={'flex flex-1 h-full items-center truncate'}
                  data-tooltip-id={!isSelectionAllowed ? tipId : undefined}
                >
                  {showHeaderPlaceholder ? (
                    <Skeleton width={'75%'} size={'2xs'} />
                  ) : (
                    <span className={'truncate'}>{props.children}</span>
                  )}
                </div>
              ) : (
                <div className={'flex items-center gap-x-2 truncate'}>
                  <MeasurementSelectionCheckbox
                    selectedColumns={selectedColumns}
                    itemId={id}
                    isLoading={showHeaderPlaceholder}
                    limit={selectedColumnsLimit}
                    color={columnColorScale(id)}
                    onChange={onColumnSelection}
                  />
                  <div
                    key={selectedColumns.includes(id) ? 'selected' : 'not-selected'}
                    className={'flex flex-1 h-full items-center truncate'}
                    data-tooltip-id={!isSelectionAllowed ? tipId : undefined}
                  >
                    <span className={'truncate'}>{props.children}</span>
                  </div>
                </div>
              )}

              {tipId && !showHeaderPlaceholder ? (
                <Tooltip key={id} id={tipId} place={'top'} positionStrategy={'fixed'}>
                  <MetricCard {...tip} />
                </Tooltip>
              ) : null}
            </div>
          )}
          {showHeaderPlaceholder ? null : <ColSorter sortDir={isSorted} />}
        </div>
        {isLastHeader ? null : <ColResizer isResizing={isResizing} onResize={onResize} />}
      </div>
    </th>
  );
});
