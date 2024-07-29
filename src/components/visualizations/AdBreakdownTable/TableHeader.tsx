import { Header, HeaderGroup, SortDirection } from '@tanstack/react-table';
import React, { useCallback } from 'react';
import { Skeleton, Tooltip, classNames } from '#/packages/ui';
import { MetricCard } from '#/src/components/metrics/MetricCard';
import { ColResizer } from '#/src/components/visualizations/AdBreakdownTable/ColResizer';
import { ColSorter } from '#/src/components/visualizations/AdBreakdownTable/ColSorter';
import { AllItemsSelectionCheckbox } from '#/src/components/visualizations/AdBreakdownTable/ItemSelectionCheckbox';
import { MeasurementSelectionCheckbox } from '#/src/components/visualizations/AdBreakdownTable/MeasurementSelectionCheckbox';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { ColumnMeta, getHeaderSize } from '#/src/components/visualizations/AdBreakdownTable/utils';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { ColorScale } from '#/src/components/visualizations/utils';
import { NOT_MEASURABLE_MODEL_FIELDS } from '#/src/constants/modelFields';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

export const TableHeader: React.FC<
  React.ComponentProps<'thead'> &
    Pick<
      TableProps,
      'id' | 'width' | 'isLoading' | 'selectedColumnsLimit' | 'showHeaderPlaceholder'
    > & {
      selectedColumns: UseSelectedColumnsState[0];
      setSelectedColumns: UseSelectedColumnsState[1];
      headerGroups: HeaderGroup<AdBreakdownResult['result']>[];
      onAllRowsSelection: (isSelected: boolean) => void;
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
    showHeaderPlaceholder,
    onAllRowsSelection,
    columnColorScale,
    selectedRowsCount,
    dataLength,
    ...rest
  } = props;

  const handleMeasurementSelection = useCallback(
    (id: string, isSelected: boolean) => {
      setSelectedColumns((prev) =>
        isSelected
          ? Array.from(new Set(selectedColumnsLimit === 1 ? [id, ...prev] : [...prev, id]))
          : prev.filter((it) => it !== id)
      );
    },
    [selectedColumnsLimit, setSelectedColumns]
  );

  const isSelectionAllowed =
    selectedColumns.length < (selectedColumnsLimit === 1 ? Infinity : selectedColumnsLimit);

  return (
    <thead
      {...rest}
      ref={ref}
      className={'block sticky top-0 w-full z-20 overflow-x-auto no-scrollbar pr-4 lg:pr-10'}
    >
      {headerGroups.map((headerGroup) => (
        <tr key={headerGroup.id} className={'flex w-fit '}>
          {headerGroup.headers.map((header, i) => {
            return (
              <TH
                key={header.id}
                tableId={id}
                header={showHeaderPlaceholder ? undefined : header}
                width={getHeaderSize(i, headerGroup.headers, width)}
                field={(header.column.columnDef.meta as ColumnMeta)?.field}
                tip={(header.column.columnDef.meta as ColumnMeta)?.tip}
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
                isResizing={header?.column.getIsResizing()}
                canSort={header?.column.getCanSort()}
                isSorted={header?.column.getIsSorted()}
              >
                {header.column.columnDef.header as string}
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
    header?: Header<AdBreakdownResult['result'], unknown>;
    isResizing: boolean;
    canSort: boolean;
    isSorted: false | SortDirection;
    tableId: string;
    field?: ColumnMeta['field'];
    tip?: ColumnMeta['tip'];
    isLast: boolean;
    isFirst: boolean;
    isSelectionAllowed: boolean;
    width: number;
    dataLength: number;
    columnColorScale: ColorScale;
    selectedRowsCount: number;
    onColumnSelection: (id: string, isSelected: boolean) => void;
    onAllRowsSelection: (isSelected: boolean) => void;
  };

const TH: React.FC<THProps> = React.memo((props) => {
  const {
    tableId,
    field,
    tip,
    header,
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
    isResizing,
    canSort,
    isSorted,
    ...rest
  } = props;

  const id = header?.id;

  const isFirstHeader = isFirst;
  const isLastHeader = isLast;

  const tipId = id && tip && `${tableId}-th-tooltip-${id}`;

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
              {!id || NOT_MEASURABLE_MODEL_FIELDS.includes(id) ? (
                <div
                  key={selectedColumns.includes(id as string) ? 'selected' : 'not-selected'}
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
                <MeasurementSelectionCheckbox
                  data-tooltip-id={!isSelectionAllowed ? tipId : undefined}
                  selectedColumns={selectedColumns}
                  itemId={id}
                  isLoading={showHeaderPlaceholder}
                  limit={selectedColumnsLimit}
                  color={columnColorScale(id)}
                  onChange={onColumnSelection}
                >
                  <div className={'flex flex-1 h-full items-center truncate'}>
                    <span className={'truncate'}>{props.children}</span>
                  </div>
                </MeasurementSelectionCheckbox>
              )}

              {tipId && !showHeaderPlaceholder ? (
                <Tooltip
                  key={id + (selectedColumns.includes(id) ? 'selected' : 'not-selected')}
                  id={tipId}
                  place={'top'}
                  positionStrategy={'fixed'}
                >
                  <MetricCard {...tip} />
                </Tooltip>
              ) : null}
            </div>
          )}
          {showHeaderPlaceholder || !header || isResizing ? null : (
            <ColSorter sortDir={isSorted} onClick={header.column.getToggleSortingHandler()} />
          )}
        </div>
        {isLastHeader || !header ? null : (
          <ColResizer isResizing={isResizing} onResize={header.getResizeHandler()} />
        )}
      </div>
    </th>
  );
});
