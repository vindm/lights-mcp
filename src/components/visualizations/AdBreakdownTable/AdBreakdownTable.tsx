'use client';
import React, { useMemo, useRef } from 'react';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';
import { classNames, pluralize, objectHash, useScrollSync, Tooltip, Skeleton } from '#/packages/ui';
import { FieldQuery } from '#/src/types/FieldQuery';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { FieldRenderFormat, ModelField } from '#/src/types/ModelField';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { NOT_MEASURABLE_MODEL_FIELDS } from '#/src/constants/modelFields';
import {
  getMetricCardDataFromField,
  MetricCard,
  MetricCardProps
} from '#/src/components/metrics/MetricCard';
import { MetricsDropdown, MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { Thumbnail } from '#/src/components/Thumbnail';
import { getFullMetricValueLabel } from '#/src/components/metrics/utils';
import { DEFAULT_SELECTED_ITEMS_COUNT } from '../utils';
import { MeasurementVisualized } from '../types';
import {
  buildPlaceholderDataFields,
  CELL_PLACEHOLDER,
  getCellSize,
  getFieldDefaultColumnSize,
  getHeaderSize,
  getPlaceholderData
} from './utils';
import { MeasurementSelectionCheckbox } from './MeasurementSelectionCheckbox';
import { ItemSelectionCheckbox } from './ItemSelectionCheckbox';
import { AllItemsSelectionCheckbox } from './AllItemsSelectionCheckbox';
import { ColSorter } from './ColSorter';
import { ColResizer } from './ColResizer';
import { CellSkeleton } from './CellSkeleton';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

const columnHelper = createColumnHelper<any>();

const excludedDimensions = ['countAdId', 'thumbnailUrl', 'largeThumbnailUrl'];

interface AdBreakdownTableProps {
  data?: AdBreakdownResult;
  loading?: boolean;
  disabled?: boolean;
  model: AdBreakdownModel;
  modelFields?: ModelField[];
  measurementOptions: MetricsDropdownOption[];
  width: number;
  countAdId?: number;
  visualizedItemsLimit: number;
  visualizedItemsColorScale: (key: string) => string;
  visualizedMeasurements: MeasurementVisualized[];
  visualizedMeasurementsLimit: number;
  visualizedMeasurementsColorScale: (key: string) => string;
  onVisualizedMeasurementsChanged: (items: MeasurementVisualized[]) => void;
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
}

export function AdBreakdownTable(props: AdBreakdownTableProps) {
  const {
    model,
    modelFields,
    measurementOptions,
    data: queryResult,
    loading: isLoading,
    visualizedItemsLimit = Infinity,
    visualizedItemsColorScale,
    visualizedMeasurements,
    visualizedMeasurementsLimit,
    visualizedMeasurementsColorScale,
    onVisualizedMeasurementsChanged,
    countAdId = DEFAULT_SELECTED_ITEMS_COUNT,
    openData,
    openMedia
  } = props;

  const modelData = model.modelData;

  const dataFields: ModelField[] = useMemo(() => {
    const fields = model
      .compileForViz(ChartType.TABLE)
      .fields.filter((it: FieldQuery) => !['FILTER', 'SORT'].includes(it.type))
      .map((it: FieldQuery) => it.name)
      .filter((it: FieldQuery['name']) => !excludedDimensions.includes(it))
      .filter(Boolean);

    const dataFields = fields
      .map((k: FieldQuery['name']) => (modelFields || []).find((it) => k == it.propertyName))
      .filter(Boolean);

    return dataFields?.length ? dataFields : buildPlaceholderDataFields(fields);
  }, [model, modelFields]);

  const columns = useMemo(
    () =>
      dataFields.map((it: ModelField, i: number) =>
        columnHelper.accessor(it.propertyName, {
          size: getFieldDefaultColumnSize(i, dataFields, props.width),
          meta: { label: it.name, tip: getMetricCardDataFromField(it) },
          header: () => {
            if (it.propertyName == 'thumbnailUrl') {
              return '';
            }
            return it.name;
          },
          cell: (info) => {
            return getFullMetricValueLabel(info.getValue(), it.renderFormat as FieldRenderFormat);
          }
        })
      ),
    [dataFields, props.width]
  );

  const sort1 = Array.isArray(modelData.config.sort)
    ? modelData.config.sort
    : [modelData.config.sort];
  const sortMemo = useMemo(
    () =>
      sort1.filter(Boolean).map((it) => ({ id: it.propertyName, desc: it.direction == 'DESC' })),
    [objectHash(sort1)]
  );

  const queryResultMemo = useMemo(() => queryResult?.result || [], [queryResult]);

  const placeholderData = useMemo(
    () => getPlaceholderData(dataFields, countAdId),
    [dataFields, countAdId]
  );

  console.log({ queryResult });

  const table = useReactTable({
    data: isLoading ? placeholderData : queryResultMemo,
    columns,
    defaultColumn: {
      minSize: 50,
      size: 150,
      maxSize: Number.MAX_SAFE_INTEGER
    },
    columnResizeMode: 'onChange',
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: {
      sorting: sortMemo
    },
    manualSorting: true,
    onSortingChange: (sort) => {
      if (typeof sort == 'function') {
        const newSort = sort(sortMemo);
        model.setSorting(
          newSort
            .filter(Boolean)
            .map((it) => ({ field: it.id, direction: it.desc ? 'DESC' : 'ASC' }))
        );
      } else {
        model.setSorting(
          sort.filter(Boolean).map((it) => ({ field: it.id, direction: it.desc ? 'DESC' : 'ASC' }))
        );
      }
    }
  });

  const headerGroups = table.getHeaderGroups();
  const rowModel = table.getRowModel();

  const firstRef = useRef(null);
  const secondRef = useRef(null);
  const thirdRef = useRef(null);

  const [handleScrollFirst, handleScrollSecond, handleScrollThird] = useScrollSync([
    firstRef,
    secondRef,
    thirdRef
  ]);

  const handleItemSelection = (items: any[]) => {
    const rows = table.getSortedRowModel().rows;

    model.setSelectedRows(
      [...items].sort((a, b) => {
        return rows.findIndex((row) => row.original[modelData.config.breakdown] === a.breakDown) >
          rows.findIndex((row) => row.original[modelData.config.breakdown] === b.breakDown)
          ? 1
          : -1;
      })
    );
  };

  const handleAllItemsSelection = (isSelected: boolean) => {
    model.setSelectedRows(
      isSelected
        ? table
            .getSortedRowModel()
            .rows.slice(0, DEFAULT_SELECTED_ITEMS_COUNT)
            .map((it) => it.original[modelData.config.breakdown])
        : []
    );
  };

  return (
    <div className='inline-block w-full align-middle rounded'>
      {measurementOptions && !props.disabled && (
        <div
          ref={thirdRef}
          onScroll={handleScrollThird}
          className={'overflow-x-auto no-scrollbar pr-10'}
        >
          <div
            className='flex gap-1 bg-gray-50 border border-b-0 border-l-0 border-neutral-2 rounded-t'
            style={{
              width:
                headerGroups.reduce(
                  (acc, headerGroup) =>
                    acc +
                    headerGroup.headers.reduce(
                      (acc, header, i) => acc + getHeaderSize(i, headerGroup.headers, props.width),
                      0
                    ),
                  0
                ) || '100%'
            }}
          >
            <div className={'sticky left-0 z-20 p-2 border-l rounded-t'}>
              <MetricsDropdown
                selectionMode={'multiple'}
                options={measurementOptions}
                selectedKeys={model.modelData.columns.map((it) => it.propertyName)}
                onSelectionChange={(keys) => {
                  model.setVizMeasurements(ChartType.TABLE, Array.of(...keys));
                }}
              />
            </div>
          </div>
        </div>
      )}
      <div className='relative'>
        <table className='block relative w-full border-spacing-0'>
          <thead
            onScroll={handleScrollFirst}
            ref={firstRef}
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
                      style={{ width: getHeaderSize(i, headerGroup.headers, props.width) }}
                      className={classNames(
                        'text-gray-500 hover:bg-gray-50',
                        'bg-gray-50 text-left p-0 text-xs font-semibold',
                        isFirstHeader ? 'sticky left-0 z-20' : 'relative'
                      )}
                    >
                      <div
                        className={classNames(
                          'group flex shrink h-10 items-center border-b border-neutral-2',
                          'border-t border-r border-neutral-2',
                          isLastHeader ? 'rounded-br' : '',
                          isFirstHeader ? 'border-l border-neutral-2 rounded-bl' : '',
                          props.disabled && isLastHeader ? 'rounded-r' : '',
                          props.disabled && isFirstHeader ? 'rounded-l' : ''
                        )}
                      >
                        <div
                          className={classNames(
                            'flex items-center w-full truncate gap-1 h-full px-3',
                            !props.disabled &&
                              header.column.getCanSort() &&
                              'cursor-pointer select-none'
                          )}
                          onClick={
                            !props.disabled && header.column.getCanSort()
                              ? header.column.getToggleSortingHandler()
                              : undefined
                          }
                        >
                          {isFirstHeader ? (
                            <AllItemsSelectionCheckbox
                              isLoading={isLoading}
                              isDisabled={props.disabled}
                              label={header.column.columnDef.meta?.label}
                              visualizedItems={modelData.config.selectedRows}
                              onChange={handleAllItemsSelection}
                            />
                          ) : (
                            <div
                              className={'flex grow shrink truncate items-center gap-x-2 h-full'}
                            >
                              {NOT_MEASURABLE_MODEL_FIELDS.includes(header.id) ? null : (
                                <MeasurementSelectionCheckbox
                                  itemId={header.id}
                                  isLoading={isLoading}
                                  isDisabled={props.disabled}
                                  limit={
                                    visualizedMeasurementsLimit === 1
                                      ? Infinity
                                      : visualizedMeasurementsLimit
                                  }
                                  visualizedMeasurements={visualizedMeasurements}
                                  color={visualizedMeasurementsColorScale(header.id)}
                                  onChange={(isSelected) => {
                                    onVisualizedMeasurementsChanged(
                                      isSelected
                                        ? visualizedMeasurementsLimit === 1
                                          ? [header.id]
                                          : [...visualizedMeasurements, header.id]
                                        : visualizedMeasurements.filter((it) => it !== header.id)
                                    );
                                  }}
                                />
                              )}
                              <div
                                className={'flex flex-1 h-full items-center truncate'}
                                data-tooltip-id={`th-tooltip-${header.id}`}
                              >
                                {isLoading ? (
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
                          {isLoading || props.disabled ? null : (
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
              const rowsLength = rowModel.rows.length;
              const isLastRow = rowIndex === rowsLength - 1;
              const visibleCells = row.getVisibleCells();

              return (
                <tr key={row.id} className={classNames('flex w-fit', 'border-b border-neutral-2')}>
                  {visibleCells.map((cell, cellIndex) => {
                    const isFirstCell = cellIndex === 0;
                    const isLastCell = cellIndex === visibleCells.length - 1;

                    return (
                      <td
                        key={cell.id}
                        style={{ width: getCellSize(cellIndex, visibleCells, props.width) }}
                        className={classNames(
                          'truncate p-0 text-sm text-gray-900 ',
                          isFirstCell
                            ? 'sticky left-0 z-10 bg-white hover:bg-gray-100 border-l border-transparent hover:border-neutral-2'
                            : '',
                          isLastRow
                            ? isFirstCell
                              ? 'rounded-bl'
                              : isLastCell
                                ? 'rounded-br'
                                : ''
                            : ''
                        )}
                      >
                        {cell.getValue() === CELL_PLACEHOLDER ? (
                          <CellSkeleton
                            isFirstCell={isFirstCell}
                            includeThumbnail={model.includeThumbnail()}
                          />
                        ) : isFirstCell ? (
                          <div className='flex shrink content-center border-r border-neutral-2 items-center'>
                            <div className={'mx-3 my-2'}>
                              <ItemSelectionCheckbox
                                item={row.original}
                                isDisabled={props.disabled}
                                limit={visualizedItemsLimit}
                                color={visualizedItemsColorScale(
                                  row.original[modelData.config.breakdown]
                                )}
                                breakdown={modelData.config.breakdown}
                                visualizedItems={modelData.config.selectedRows}
                                onVisualizedItemsChanged={handleItemSelection}
                              />
                            </div>
                            {model.includeThumbnail() ? (
                              <Thumbnail
                                className={'w-12 h-12 mr-2 my-2 rounded'}
                                src={row.original.thumbnailUrl}
                                width={48}
                                height={48}
                                loading={isLoading}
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
                              {modelData.config.breakdown !== Breakdown.AD_ID &&
                                row.original.countAdId && (
                                  <span className='text-gray-500'>
                                    {row.original.countAdId}{' '}
                                    {pluralize(row.original.countAdId, 'ad')}
                                  </span>
                                )}
                            </div>
                          </div>
                        ) : (
                          <div className={'px-3 py-1 flex shrink h-full items-center'}>
                            <span className={'truncate text-gray-600'}>
                              {flexRender(cell.column.columnDef.cell, cell.getContext())}
                            </span>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>

        {headerGroups.map((headerGroup) =>
          headerGroup.headers.map((header) => {
            const tip = header.column.columnDef.meta?.tip as MetricCardProps;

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
