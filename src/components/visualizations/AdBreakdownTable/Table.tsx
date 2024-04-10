import { useQuery } from '@tanstack/react-query';
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';
import type { Table as ITable } from '@tanstack/table-core';
import React, { useRef } from 'react';
import {
  LoaderOverlay,
  Skeleton,
  Tooltip,
  classNames,
  pluralize,
  useScrollSync
} from '#/packages/ui';
import httpClient from '#/src/api/backendHttpClient';
import { MetricCard, MetricCardProps } from '#/src/components/metrics/MetricCard';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { Thumbnail } from '#/src/components/Thumbnail';
import {
  useColumnsColorScale,
  useRowsColorScale
} from '#/src/components/visualizations/useColorScale';
import { NOT_MEASURABLE_MODEL_FIELDS } from '#/src/constants/modelFields';
import { AdBreakdownModel, AxisAssignment } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { ModelField } from '#/src/types/ModelField';
import { AdBreakdownTableBar } from './AdBreakdownTableBar';
import { CellSkeleton } from './CellSkeleton';
import { ColResizer } from './ColResizer';
import { ColSorter } from './ColSorter';
import { AllItemsSelectionCheckbox, ItemSelectionCheckbox } from './ItemSelectionCheckbox';
import { MeasurementSelectionCheckbox } from './MeasurementSelectionCheckbox';
import { Summary } from './summary/calcSummary';
import { TableCellSummaryTip } from './summary/TableCellSummaryTip';
import { TableSummaryCell } from './summary/TableSummaryCell';
import { TableCell } from './TableCell';
import { TablePagination } from './TablePagination';
import { useTableRowsSelection } from './useTableRowsSelection';
import { getHeaderSize } from './utils';

const EMPTY_DATA: any[] = [];

export const Table = React.memo<{
  model: AdBreakdownModel;
  table: ITable<any>;
  summary: Summary | null;
  width: number;
  columns: any[];
  placeholderData: any[];
  sortConfig;
  onSortChange;
  pagination;
  onPaginationChange;
  disabled?: boolean;
  isLoading: boolean;
  queryResult?: any[];
  showPlaceholder: boolean;
  showHeaderPlaceholder: boolean;
  measurementOptions?: MetricsDropdownOption[];
  selectedRowsLimit: number;
  selectedColumnsLimit: number;
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
}>((props) => {
  const {
    model,
    columns,
    placeholderData,
    sortConfig,
    onSortChange,
    pagination,
    onPaginationChange,
    summary,
    width,
    disabled,
    isLoading,
    queryResult,
    showPlaceholder,
    showHeaderPlaceholder,
    measurementOptions,
    selectedRowsLimit,
    selectedColumnsLimit,
    openData,
    openMedia
  } = props;

  const table = useReactTable({
    data: (showPlaceholder ? placeholderData : queryResult) || EMPTY_DATA,
    columns,
    defaultColumn: {
      minSize: 50,
      size: 150,
      maxSize: Number.MAX_SAFE_INTEGER
    },
    columnResizeMode: 'onChange',
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    pageCount: pagination?.maxPage,
    rowCount: pagination?.count,
    state: {
      sorting: sortConfig,
      pagination: {
        pageIndex: pagination?.pageNumber || 0,
        pageSize: pagination?.pageSize || 20
      }
    },
    manualSorting: true,
    manualPagination: true,
    onSortingChange: onSortChange,
    onPaginationChange: onPaginationChange
  });

  const modelData = model.modelData;
  const breakdown = modelData.config.breakdown;
  const selectedRows = modelData.config.selectedRows;
  const selectedVisualization = modelData.config.selectedVisualization;
  const selectedColumns = model.getAxisColumns(AxisAssignment.Y).map((col) => col.propertyName);
  const includeThumbnail = model.includeThumbnail();

  const headerGroups = table.getHeaderGroups();
  const rowModel = table.getRowModel();
  const rowsLength = rowModel.rows.length;

  const { handleRowsSelection, handleAllRowsSelection } = useTableRowsSelection({ model, table });

  const selectedRowColorScale = useRowsColorScale({
    rows: selectedRows,
    visualization: selectedVisualization
  });
  const selectedColumnColorScale = useColumnsColorScale({
    columns: selectedColumns,
    visualization: selectedVisualization
  });

  const firstRef = useRef(null);
  const secondRef = useRef(null);
  const thirdRef = useRef(null);
  const [handleScrollFirst, handleScrollSecond, handleScrollThird] = useScrollSync([
    firstRef,
    secondRef,
    thirdRef
  ]);

  return (
    <div className='inline-block w-full align-middle rounded'>
      {measurementOptions && (
        <AdBreakdownTableBar
          ref={thirdRef}
          onScroll={handleScrollThird}
          width={width}
          model={model}
          table={table}
          measurementOptions={measurementOptions}
        />
      )}
      <div className='relative'>
        <LoaderOverlay isLoading={isLoading && !showPlaceholder} />
        <div
          className={
            'absolute z-20 right-0 top-0 bottom-0 w-10 bg-gradient-to-r from-transparent to-white'
          }
        />
        <table className='block relative w-full border-spacing-0'>
          <thead
            ref={firstRef}
            onScroll={handleScrollFirst}
            className={'block sticky top-0 w-full z-20 overflow-x-auto no-scrollbar pr-10'}
          >
            {headerGroups.map((headerGroup) => (
              <tr key={headerGroup.id} className={'flex w-fit '}>
                {headerGroup.headers.map((header, i) => {
                  const isFirstHeader = i === 0;
                  const isLastHeader = i === headerGroup.headers.length - 1;

                  return (
                    <th
                      key={header.id}
                      style={{ width: getHeaderSize(i, headerGroup.headers, width) }}
                      className={classNames(
                        'text-gray-500 hover:bg-gray-50',
                        'bg-gray-50 text-left p-0 text-xs font-semibold',
                        isFirstHeader ? 'sticky left-0 z-20' : 'relative'
                      )}
                    >
                      <div
                        className={classNames(
                          'group flex shrink h-10 items-center',
                          'border-b border-t border-r border-neutral-2',
                          isLastHeader ? 'rounded-br' : '',
                          isFirstHeader ? 'border-l rounded-bl' : ''
                          // disabled && isLastHeader ? 'rounded-r' : '',
                          // disabled && isFirstHeader ? 'rounded-l' : ''
                        )}
                      >
                        <div
                          className={classNames(
                            'flex items-center w-full truncate gap-1 h-full px-3',
                            header.column.getCanSort() && 'cursor-pointer select-none'
                          )}
                          onClick={
                            header.column.getCanSort()
                              ? header.column.getToggleSortingHandler()
                              : undefined
                          }
                        >
                          {isFirstHeader ? (
                            <AllItemsSelectionCheckbox
                              isLoading={isLoading && (!queryResult || !selectedRows?.length)}
                              // isDisabled={disabled}
                              field={(header.column.columnDef.meta as { field: ModelField })?.field}
                              visualizedItems={selectedRows}
                              onChange={handleAllRowsSelection}
                            />
                          ) : (
                            <div
                              className={'flex grow shrink truncate items-center gap-x-2 h-full'}
                            >
                              {NOT_MEASURABLE_MODEL_FIELDS.includes(header.id) ? null : (
                                <MeasurementSelectionCheckbox
                                  model={model}
                                  selectedColumns={selectedColumns}
                                  itemId={header.id}
                                  isLoading={showHeaderPlaceholder}
                                  // isDisabled={disabled}
                                  limit={selectedColumnsLimit}
                                  color={selectedColumnColorScale(header.id)}
                                />
                              )}
                              <div
                                className={'flex flex-1 h-full items-center truncate'}
                                data-tooltip-id={`th-tooltip-${header.id}`}
                              >
                                {showHeaderPlaceholder ? (
                                  <Skeleton width={'75%'} size={'2xs'} />
                                ) : (
                                  <span className={'truncate'}>
                                    {flexRender(
                                      header.column.columnDef.header,
                                      header.getContext()
                                    )}
                                  </span>
                                )}
                              </div>
                            </div>
                          )}
                          {showHeaderPlaceholder ? null : (
                            <ColSorter sortDir={header.column.getIsSorted()} />
                          )}
                        </div>
                        {isLastHeader ? null : (
                          <ColResizer
                            isResizing={header.column.getIsResizing()}
                            onResize={header.getResizeHandler()}
                          />
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody
            onScroll={handleScrollSecond}
            ref={secondRef}
            className={'block overflow-x-auto pr-10'}
          >
            {rowModel.rows.map((row, rowIndex) => {
              const isLastRow = rowIndex === rowsLength - 1;
              const visibleCells = row.getVisibleCells();

              return (
                <tr key={row.id} className={'flex w-fit border-b border-neutral-2'}>
                  {visibleCells.map((cell, cellIndex) => {
                    const cluster = summary?.[cell.column.id]?.top.find(
                      (item) => item[breakdown] === cell.row.original[breakdown]
                    )?.cluster;

                    return (
                      <TableCell
                        key={cell.id}
                        cell={cell}
                        cellIndex={cellIndex}
                        cells={visibleCells}
                        width={width}
                        isLastRow={isLastRow}
                        className={
                          [
                            'bg-primary-1/80 border-r-white',
                            'bg-primary-1/60 border-r-white',
                            'bg-primary-1/40 border-r-white',
                            'bg-primary-1/30 border-r-white'
                          ][cluster]
                        }
                        tip={
                          summary?.[cell.column.id] &&
                          !showPlaceholder && (
                            <TableCellSummaryTip
                              id={cell.column.id}
                              value={cell.getValue() as number}
                              breakdown={breakdown}
                              summary={summary}
                            />
                          )
                        }
                      >
                        {showPlaceholder ? (
                          <CellSkeleton
                            isFirstCell={cellIndex === 0}
                            includeThumbnail={includeThumbnail}
                          />
                        ) : cellIndex === 0 ? (
                          <>
                            <div className={'mx-3 my-2'}>
                              <ItemSelectionCheckbox
                                item={row.original}
                                // isDisabled={disabled}
                                limit={selectedRowsLimit}
                                color={selectedRowColorScale(row.original[breakdown])}
                                breakdown={breakdown}
                                visualizedItems={selectedRows}
                                onVisualizedItemsChanged={handleRowsSelection}
                              />
                            </div>
                            {includeThumbnail ? (
                              <Thumbnail
                                className={'w-12 h-12 mr-2 my-2 rounded'}
                                src={row.original.thumbnailUrl}
                                width={48}
                                height={48}
                                loading={showPlaceholder}
                                onClick={() => openMedia?.(row.original)}
                              />
                            ) : null}
                            <div
                              className='truncate cursor-pointer flex-1 flex flex-col justify-center mr-3 py-3'
                              onClick={() => openData?.(row.original)}
                            >
                              <span className={'truncate font-medium'}>
                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                              </span>
                              {breakdown !== Breakdown.AD_ID && row.original.countAdId && (
                                <span className='text-gray-500'>
                                  {row.original.countAdId} {pluralize(row.original.countAdId, 'ad')}
                                </span>
                              )}
                            </div>
                          </>
                        ) : (
                          <span className={'truncate text-gray-800'}>
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </span>
                        )}
                      </TableCell>
                    );
                  })}
                </tr>
              );
            })}
            {summary ? (
              <tr className={'flex w-fit border-b border-neutral-2'}>
                {rowModel.rows[0]
                  ?.getVisibleCells()
                  .map((cell, cellIndex) => (
                    <TableSummaryCell
                      key={cell.id}
                      cell={cell}
                      cellIndex={cellIndex}
                      cells={rowModel.rows[0].getVisibleCells()}
                      width={width}
                      summary={summary}
                    />
                  ))}
              </tr>
            ) : null}
          </tbody>
        </table>

        {queryResult && pagination ? (
          <TablePagination table={table} total={pagination.count} />
        ) : null}

        {headerGroups.map((headerGroup) =>
          headerGroup.headers.map((header) => {
            const tip = (header.column.columnDef.meta as { tip: MetricCardProps })?.tip;

            return tip ? (
              <Tooltip
                key={header.id}
                id={`th-tooltip-${header.id}`}
                place={'top'}
                positionStrategy={'fixed'}
              >
                <MetricCard {...tip} />
              </Tooltip>
            ) : null;
          })
        )}
      </div>
    </div>
  );
});
