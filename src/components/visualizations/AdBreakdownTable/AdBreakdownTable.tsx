'use client';
import React, { useMemo, useRef } from 'react';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';
import {
  classNames,
  LoaderOverlay,
  pluralize,
  Skeleton,
  Tooltip,
  useScrollSync
} from '#/packages/ui';
import { Breakdown } from '#/src/types/Breakdown';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import type { ModelField } from '#/src/types/ModelField';
import type { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import {
  getMetricCardDataFromField,
  MetricCard,
  MetricCardProps
} from '#/src/components/metrics/MetricCard';
import { Thumbnail } from '#/src/components/Thumbnail';
import { getFullMetricValueLabel } from '#/src/components/metrics/utils';
import { NOT_MEASURABLE_MODEL_FIELDS } from '#/src/constants/modelFields';
import { DEFAULT_SELECTED_ITEMS_COUNT } from '../utils';
import { useColumnsColorScale, useRowsColorScale } from '../useColorScale';
import { useTableQueryResult } from '../useTableQueryResult';
import {
  buildPlaceholderDataFields,
  CELL_PLACEHOLDER,
  getFieldDefaultColumnSize,
  getHeaderSize,
  getPlaceholderData
} from './utils';
import { useSummary } from './summary/useSummary';
import { TableSummaryCell } from './summary/TableSummaryCell';
import { TableCellSummaryTip } from './summary/TableCellSummaryTip';
import { useTableSort } from './useTableSort';
import { useTableRowsSelection } from './useTableRowsSelection';
import { AdBreakdownTableBar } from './AdBreakdownTableBar';
import { ItemSelectionCheckbox } from './ItemSelectionCheckbox';
import { AllItemsSelectionCheckbox } from './AllItemsSelectionCheckbox';
import { MeasurementSelectionCheckbox } from './MeasurementSelectionCheckbox';
import { TablePagination } from './TablePagination';
import { TableCell } from './TableCell';
import { ColSorter } from './ColSorter';
import { ColResizer } from './ColResizer';
import { CellSkeleton } from './CellSkeleton';
import { useFlag } from '@unleash/nextjs';

const columnHelper = createColumnHelper<any>();

const excludedDimensions = ['countAdId', 'thumbnailUrl', 'largeThumbnailUrl', 'assetType'];

const EMPTY_DATA: [] = [];

interface AdBreakdownTableProps {
  disabled?: boolean;
  model: AdBreakdownModel;
  modelFields?: ModelField[];
  measurementOptions?: MetricsDropdownOption[];
  width: number;
  countAdId?: number;
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
}

const getDataFields = (
  columns: AdBreakdownSpecsColumn[],
  breakdown: Breakdown,
  modelFields?: ModelField[]
) => {
  const fields: AdBreakdownSpecsColumn['propertyName'][] = columns
    .filter((column) => !excludedDimensions.includes(column.propertyName))
    .map((column) => column.propertyName)
    .sort((propertyName) => (propertyName === breakdown ? -1 : 1));

  const dataFields =
    modelFields &&
    (fields
      .map((k) => modelFields.find((it) => k == it.propertyName))
      .filter(Boolean) as ModelField[]);

  return dataFields?.length ? dataFields : (buildPlaceholderDataFields(fields) as ModelField[]);
};

export function AdBreakdownTable(props: AdBreakdownTableProps) {
  const {
    model,
    modelFields,
    measurementOptions,
    countAdId = DEFAULT_SELECTED_ITEMS_COUNT,
    width,
    disabled,
    openData,
    openMedia
  } = props;

  const modelData = model.modelData;
  const modelColumns = modelData.columns;
  const breakdown = modelData.config.breakdown;
  const selectedVisualization = modelData.config.selectedVisualization;
  const selectedRows = modelData.config.selectedRows;
  const selectedColumns = model.getAxisColumns(AxisAssignment.Y).map((col) => col.propertyName);
  const includeThumbnail = model.includeThumbnail();

  const {
    data: queryResult,
    isLoading,
    selectedRowsLimit,
    selectedColumnsLimit
  } = useTableQueryResult({ model, disabled });

  const selectedRowColorScale = useRowsColorScale({
    rows: selectedRows,
    visualization: selectedVisualization
  });
  const selectedColumnColorScale = useColumnsColorScale({
    columns: selectedColumns,
    visualization: selectedVisualization
  });

  const dataFields = useMemo<ModelField[]>(
    () => getDataFields(modelColumns, modelData.config.breakdown, modelFields),
    [modelColumns, modelData.config.breakdown, modelFields]
  );

  const columns = useMemo(
    () =>
      dataFields.map((it: ModelField, i: number) =>
        columnHelper.accessor(it.propertyName, {
          size: getFieldDefaultColumnSize(i, dataFields, width),
          meta: { label: it.name, tip: getMetricCardDataFromField(it) },
          header: it.name,
          cell: (info) => {
            const value = info.getValue();

            return getFullMetricValueLabel(value, it.renderFormat);
          }
        })
      ),
    [dataFields, width]
  );

  const withSummary = useFlag('superads.table.summary');
  const summary = useSummary({ dataFields: withSummary ? dataFields : undefined, queryResult });

  const showPlaceholder = !selectedRows || (isLoading && !queryResult);
  const showHeaderPlaceholder = isLoading && !queryResult;

  const placeholderData = useMemo(
    () => getPlaceholderData(dataFields, countAdId),
    [dataFields, countAdId]
  );

  const firstRef = useRef(null);
  const secondRef = useRef(null);
  const thirdRef = useRef(null);
  const [handleScrollFirst, handleScrollSecond, handleScrollThird] = useScrollSync([
    firstRef,
    secondRef,
    thirdRef
  ]);

  const { sortConfig, handleSortChange } = useTableSort({ model });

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
    initialState: {
      pagination: {
        pageSize: 20
      }
    },
    state: {
      sorting: sortConfig
    },
    manualSorting: true,
    onSortingChange: handleSortChange
  });

  const headerGroups = table.getHeaderGroups();
  const rowModel = table.getRowModel();
  const rowsLength = rowModel.rows.length;

  const { handleRowsSelection, handleAllRowsSelection } = useTableRowsSelection({ model, table });

  return (
    <div className='inline-block w-full align-middle rounded'>
      {measurementOptions && !disabled && (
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
                          isFirstHeader ? 'border-l rounded-bl' : '',
                          disabled && isLastHeader ? 'rounded-r' : '',
                          disabled && isFirstHeader ? 'rounded-l' : ''
                        )}
                      >
                        <div
                          className={classNames(
                            'flex items-center w-full truncate gap-1 h-full px-3',
                            !disabled && header.column.getCanSort() && 'cursor-pointer select-none'
                          )}
                          onClick={
                            !disabled && header.column.getCanSort()
                              ? header.column.getToggleSortingHandler()
                              : undefined
                          }
                        >
                          {isFirstHeader ? (
                            <AllItemsSelectionCheckbox
                              isLoading={showHeaderPlaceholder}
                              isDisabled={disabled}
                              label={(header.column.columnDef.meta as { label: string })?.label}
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
                                  isDisabled={disabled}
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
                          {showHeaderPlaceholder || disabled ? null : (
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
                          summary &&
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
                                isDisabled={disabled}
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

        {queryResult ? <TablePagination table={table} queryResult={queryResult} /> : null}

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
}
