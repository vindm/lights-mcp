import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';
import { OnChangeFn, SortingState } from '@tanstack/table-core';
import React, { RefObject, useCallback, useMemo, useRef } from 'react';
import {
  LoaderOverlay,
  Skeleton,
  Tooltip,
  classNames,
  pluralize,
  useScrollSync
} from '#/packages/ui';
import { MetricCard } from '#/src/components/metrics/MetricCard';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { Thumbnail } from '#/src/components/Thumbnail';
import { PaginationMeta } from '#/src/components/visualizations/AdBreakdownTable/pagination/usePaginationMetaQuery';
import { clusterClassNames } from '#/src/components/visualizations/AdBreakdownTable/summary/clusterClassNames';
import { TablePaginationState } from '#/src/components/visualizations/AdBreakdownTable/useTablePagination';
import {
  UseSelectedColumnsState,
  useSelectedColumnsState
} from '#/src/components/visualizations/useSelectedColumnsState';
import { useVisualizationColorScales } from '#/src/components/visualizations/useVisualizationColorScales';
import { NOT_MEASURABLE_MODEL_FIELDS } from '#/src/constants/modelFields';
import { VisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { AdsAccount } from '#/src/types/AdsAccount';
import { Breakdown } from '#/src/types/Breakdown';
import { FieldGoalDirection } from '#/src/types/ModelField';
import { AdBreakdownTableBar } from './AdBreakdownTableBar';
import { CellSkeleton } from './CellSkeleton';
import { ColResizer } from './ColResizer';
import { ColSorter } from './ColSorter';
import { AllItemsSelectionCheckbox, ItemSelectionCheckbox } from './ItemSelectionCheckbox';
import { MeasurementSelectionCheckbox } from './MeasurementSelectionCheckbox';
import { TablePagination } from './pagination/TablePagination';
import { TableSummary } from './summary/calcSummary';
import { TableCellSummaryTip } from './summary/TableCellSummaryTip';
import { TableSummaryCell } from './summary/TableSummaryCell';
import { TableCell } from './TableCell';
import { useTableRowsSelection } from './useTableRowsSelection';
import { ColumnMeta, getHeaderSize } from './utils';

const EMPTY_DATA: AdBreakdownResult['result'] = [];

export const Table = React.memo<{
  id: string;
  adsAccount: AdsAccount;
  scrollToRef: RefObject<HTMLDivElement>;
  summary: TableSummary | null;
  width: number;
  columns: any[];
  modelColumns: AdBreakdownSpecs['columns'];
  pagination: AdBreakdownSpecs['pagination'];
  breakdown: AdBreakdownSpecs['config']['breakdown'];
  selectedRows: AdBreakdownSpecs['config']['selectedRows'];
  selectedColumns: UseSelectedColumnsState[0];
  setSelectedColumns: UseSelectedColumnsState[1];
  selectedVisualization: AdBreakdownSpecs['config']['selectedVisualization'];
  placeholderData: AdBreakdownResult['result'];
  paginationMeta?: PaginationMeta;
  onPaginationChange: OnChangeFn<TablePaginationState>;
  sortConfig: SortingState;
  onSortChange: OnChangeFn<SortingState>;
  disabled?: boolean;
  isLoading: boolean;
  queryResult?: AdBreakdownResult['result'];
  showPlaceholder: boolean;
  showHeaderPlaceholder: boolean;
  measurementOptions?: MetricsDropdownOption[];
  selectedRowsLimit: number;
  selectedColumnsLimit: number;
  setModelColumns: AdBreakdownModel['setColumns'];
  setAxisColumns: AdBreakdownModel['setVisualizationColumns'];
  getAxisColumns: AdBreakdownModel['getAxisColumns'];
  setSelectedRows: AdBreakdownModel['setSelectedRows'];
  getAxisFocusedKey?: VisualizationFocusedAxesState['getAxisFocusedKey'];
  setAxisFocusedKey?: VisualizationFocusedAxesState['setAxisFocusedKey'];
  includeThumbnail: boolean;
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
}>((props) => {
  const {
    id,
    adsAccount,
    scrollToRef,
    modelColumns,
    pagination,
    breakdown,
    selectedRows,
    selectedRowsLimit,
    selectedColumns,
    selectedColumnsLimit,
    selectedVisualization,
    columns,
    placeholderData,
    sortConfig,
    onSortChange,
    paginationMeta,
    onPaginationChange,
    summary,
    width,
    isLoading,
    queryResult,
    showPlaceholder,
    showHeaderPlaceholder,
    measurementOptions,
    setModelColumns,
    setAxisColumns,
    getAxisColumns,
    setSelectedRows,
    includeThumbnail,
    openData,
    openMedia,
    getAxisFocusedKey,
    setAxisFocusedKey
  } = props;

  const data = (showPlaceholder ? placeholderData : queryResult) || EMPTY_DATA;

  const table = useReactTable({
    data,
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
    pageCount: paginationMeta?.maxPage,
    rowCount: paginationMeta?.count,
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

  const headerGroups = table.getHeaderGroups();
  const rowModel = table.getRowModel();

  const { handleRowsSelection, handleAllRowsSelection } = useTableRowsSelection({
    breakdown,
    setSelectedRows,
    table
  });

  const { rowColorScale, columnColorScale } = useVisualizationColorScales({
    selectedRows,
    selectedColumns,
    modelColumns,
    showPlaceholder,
    selectedVisualization
  });

  const firstRef = useRef(null);
  const secondRef = useRef(null);
  const thirdRef = useRef(null);

  const handleScroll = useScrollSync(
    useMemo(() => [firstRef, secondRef, thirdRef], [firstRef, secondRef, thirdRef])
  );

  return (
    <div className='inline-block w-full align-middle rounded' ref={scrollToRef}>
      {measurementOptions && (
        <AdBreakdownTableBar
          ref={thirdRef}
          onScroll={handleScroll}
          width={width}
          columns={modelColumns}
          setColumns={setModelColumns}
          table={table}
          measurementOptions={measurementOptions}
          loading={showHeaderPlaceholder}
        />
      )}
      <div className='relative'>
        <LoaderOverlay isLoading={isLoading && !showPlaceholder} />
        <div
          className={
            'absolute z-20 right-0 top-0 bottom-0 w-4 sm:w-10 bg-gradient-to-r from-transparent to-white'
          }
        />
        <table className='block relative w-full border-spacing-0'>
          <TableHeader
            id={id}
            ref={firstRef}
            width={width}
            totalSize={table.getTotalSize()}
            dataLength={data.length}
            headerGroups={headerGroups}
            isLoading={isLoading && (!queryResult || !selectedRows?.length)}
            showHeaderPlaceholder={showHeaderPlaceholder}
            onScroll={handleScroll}
            selectedColumns={selectedColumns}
            selectedColumnsLimit={selectedColumnsLimit}
            selectedRowsCount={selectedRows?.length}
            setAxisColumns={setAxisColumns}
            getAxisColumns={getAxisColumns}
            columnColorScale={columnColorScale}
            handleAllRowsSelection={handleAllRowsSelection}
            className={'block sticky top-0 w-full z-20 overflow-x-auto no-scrollbar pr-4 lg:pr-10'}
          />
          <TableBody
            id={id}
            ref={secondRef}
            className={'block overflow-x-auto pr-4 lg:pr-10'}
            rows={rowModel.rows}
            summary={summary}
            width={width}
            totalSize={table.getTotalSize()}
            breakdown={breakdown}
            showPlaceholder={showPlaceholder}
            getAxisFocusedKey={getAxisFocusedKey}
            setAxisFocusedKey={setAxisFocusedKey}
            includeThumbnail={includeThumbnail}
            adsAccount={adsAccount}
            selectedRows={selectedRows}
            selectedRowsLimit={selectedRowsLimit}
            rowColorScale={rowColorScale}
            openMedia={openMedia}
            openData={openData}
            onRowsSelection={handleRowsSelection}
            onScroll={handleScroll}
          />
        </table>

        {queryResult && paginationMeta ? (
          <TablePagination table={table} total={paginationMeta.count} />
        ) : null}
      </div>
    </div>
  );
});

const TableHeader = React.memo(
  React.forwardRef((props, ref) => {
    const {
      id,
      width,
      isLoading,
      headerGroups,
      selectedColumns: initialSelectedColumns,
      selectedColumnsLimit,
      setAxisColumns,
      getAxisColumns,
      showHeaderPlaceholder,
      handleAllRowsSelection,
      columnColorScale,
      selectedRowsCount,
      dataLength,
      ...rest
    } = props;

    const [selectedColumns, setSelectedColumns] = useSelectedColumnsState(
      initialSelectedColumns,
      useCallback(
        (selectedColumns: AdBreakdownSpecsColumn['propertyName'][]) => {
          setAxisColumns(selectedColumns, AxisAssignment.Y);
        },
        [setAxisColumns]
      )
    );

    return (
      <thead
        {...rest}
        ref={ref}
        className={'block sticky top-0 w-full z-20 overflow-x-auto no-scrollbar pr-4 lg:pr-10'}
      >
        {headerGroups.map((headerGroup) => (
          <tr key={headerGroup.id} className={'flex w-fit '}>
            {headerGroup.headers.map((header, i) => {
              const isFirstHeader = i === 0;
              const isLastHeader = i === headerGroup.headers.length - 1;
              const tip = (header.column.columnDef.meta as ColumnMeta)?.tip;
              const tipId = tip && `${id}-th-tooltip-${header.id}`;
              const isSelectionAllowed =
                selectedColumns.length <
                (selectedColumnsLimit === 1 ? Infinity : selectedColumnsLimit);

              return (
                <th
                  key={header.id}
                  style={{ width: getHeaderSize(i, headerGroup.headers, width) }}
                  className={classNames(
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
                          isLoading={isLoading || showHeaderPlaceholder}
                          field={(header.column.columnDef.meta as ColumnMeta)?.field}
                          itemsCount={Math.min(dataLength, selectedRowsCount || 0)}
                          onChange={handleAllRowsSelection}
                        />
                      ) : (
                        <div
                          key={selectedColumns.includes(header.id) ? 'selected' : 'not-selected'}
                          className={'flex grow shrink truncate items-center gap-x-2 h-full'}
                          data-tooltip-id={isSelectionAllowed ? tipId : undefined}
                        >
                          {NOT_MEASURABLE_MODEL_FIELDS.includes(header.id) ? (
                            <div
                              key={
                                selectedColumns.includes(header.id) ? 'selected' : 'not-selected'
                              }
                              className={'flex flex-1 h-full items-center truncate'}
                              data-tooltip-id={!isSelectionAllowed ? tipId : undefined}
                            >
                              {showHeaderPlaceholder ? (
                                <Skeleton width={'75%'} size={'2xs'} />
                              ) : (
                                <span className={'truncate'}>
                                  {flexRender(header.column.columnDef.header, header.getContext())}
                                </span>
                              )}
                            </div>
                          ) : (
                            <MeasurementSelectionCheckbox
                              setAxisColumns={setAxisColumns}
                              getAxisColumns={getAxisColumns}
                              selectedColumns={selectedColumns}
                              setSelectedColumns={setSelectedColumns}
                              itemId={header.id}
                              isLoading={showHeaderPlaceholder}
                              limit={selectedColumnsLimit}
                              color={columnColorScale(header.id)}
                            >
                              <div
                                key={
                                  selectedColumns.includes(header.id) ? 'selected' : 'not-selected'
                                }
                                className={'flex flex-1 h-full items-center truncate'}
                                data-tooltip-id={!isSelectionAllowed ? tipId : undefined}
                              >
                                <span className={'truncate'}>
                                  {flexRender(header.column.columnDef.header, header.getContext())}
                                </span>
                              </div>
                            </MeasurementSelectionCheckbox>
                          )}

                          {tipId ? (
                            <Tooltip
                              key={header.id}
                              id={tipId}
                              place={'top'}
                              positionStrategy={'fixed'}
                            >
                              <MetricCard {...tip} />
                            </Tooltip>
                          ) : null}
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
    );
  })
);

const TableBody = React.memo(
  React.forwardRef((props, ref) => {
    const {
      id,
      width,
      rows,
      summary,
      breakdown,
      showPlaceholder,
      getAxisFocusedKey,
      setAxisFocusedKey,
      includeThumbnail,
      adsAccount,
      selectedRows,
      selectedRowsLimit,
      rowColorScale,
      onRowsSelection,
      openMedia,
      openData,
      ...rest
    } = props;

    const rowsLength = rows.length;

    return (
      <tbody {...rest} ref={ref}>
        {rows.map((row, rowIndex) => {
          const isLastRow = rowIndex === rowsLength - 1;
          const visibleCells = row.getVisibleCells();

          return (
            <tr key={row.id} className={'flex w-fit border-b border-neutral-2'}>
              {visibleCells.map((cell, cellIndex) => {
                const isFirstCell = cellIndex === 0;
                const cellSummary = summary?.[cell.column.id];
                const cluster =
                  cellSummary?.top.find((item) => item[breakdown] === cell.row.original[breakdown])
                    ?.cluster ?? -1;

                return (
                  <TableCell
                    key={cell.id}
                    tableId={id}
                    cell={cell}
                    cellIndex={cellIndex}
                    cells={visibleCells}
                    width={width}
                    isLastRow={isLastRow}
                    className={classNames(
                      clusterClassNames[cluster],
                      isFirstCell &&
                        getAxisFocusedKey?.(AxisAssignment.SERIES) === cell.row.original[breakdown]
                        ? 'bg-gray-100'
                        : ''
                    )}
                    tip={
                      cellSummary &&
                      !showPlaceholder && (
                        <TableCellSummaryTip
                          value={cell.getValue() as number}
                          breakdown={breakdown}
                          avg={cellSummary.avg}
                          shouldBeMore={cellSummary.goalDirection === FieldGoalDirection.HIGHER}
                        />
                      )
                    }
                    onPointerOver={
                      isFirstCell
                        ? () => {
                            setAxisFocusedKey?.(AxisAssignment.SERIES, row.original[breakdown]);
                          }
                        : undefined
                    }
                    onPointerOut={
                      isFirstCell
                        ? () => {
                            setAxisFocusedKey?.(AxisAssignment.SERIES, null);
                          }
                        : undefined
                    }
                  >
                    {showPlaceholder ? (
                      <CellSkeleton isFirstCell={isFirstCell} includeThumbnail={includeThumbnail} />
                    ) : isFirstCell ? (
                      <div className={'flex flex-1 truncate items-center'}>
                        <div className={'mx-3 my-2'}>
                          <ItemSelectionCheckbox
                            item={row.original}
                            // isDisabled={disabled}
                            limit={selectedRowsLimit}
                            color={rowColorScale(row.original[breakdown])}
                            breakdown={breakdown}
                            visualizedItems={selectedRows}
                            onVisualizedItemsChanged={onRowsSelection}
                          />
                        </div>
                        {includeThumbnail ? (
                          <Thumbnail
                            key={row.original.thumbnailUrl}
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
                      </div>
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
            {rows[0]?.getVisibleCells().map((cell, cellIndex, cells) => {
              return (
                <TableSummaryCell
                  key={cell.id}
                  cell={cell}
                  cellIndex={cellIndex}
                  cells={cells}
                  width={width}
                  summary={summary?.[cell.column.id]}
                  currency={adsAccount?.currency}
                />
              );
            })}
          </tr>
        ) : null}
      </tbody>
    );
  })
);
