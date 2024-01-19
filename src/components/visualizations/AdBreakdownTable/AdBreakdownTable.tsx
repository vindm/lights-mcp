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
import { AdBreakdownResult, MeasurementOption, ModelFields } from '#/src/api/datamodel';
import { FieldQuery } from '#/src/types/FieldQuery';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { AdBreakdownModel } from '#/src/hooks/AdBreakdownModel';
import {
  getMetricCardDataFromField,
  MetricCard,
  MetricCardProps
} from '#/src/components/metrics/MetricCard';
import { MetricsDropdown } from '#/src/components/metrics/MetricsDropdown';
import { getFullMetricValueLabel } from '#/src/components/metrics/utils';
import { ItemVisualized, MeasurementVisualized } from '../types';
import { Thumbnail } from '../../Thumbnail';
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
import { FieldRenderFormat } from '#/src/types/ModelField';

const columnHelper = createColumnHelper<any>();

const excludedDimensions = ['countAdId', 'thumbnailUrl', 'largeThumbnailUrl'];
const nonMetricHeders = ['adName', 'adsetName', 'campaignName', 'facebookPageName'];

interface AdBreakdownTableProps {
  data?: AdBreakdownResult;
  loading?: boolean;
  disabled?: boolean;
  model: AdBreakdownModel;
  modelFields?: ModelFields[];
  measurementOptions: MeasurementOption[];
  width: number;
  countAdId?: number;
  visualizedItems: ItemVisualized[];
  visualizedItemsLimit: number;
  visualizedItemsColorScale: (key: string) => string;
  onVisualizedItemsChanged: (items: ItemVisualized[]) => void;
  onAllVisualizedItemsChanged: (items: ItemVisualized[]) => void;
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
    visualizedItems,
    visualizedItemsLimit,
    visualizedItemsColorScale,
    onVisualizedItemsChanged,
    onAllVisualizedItemsChanged,
    visualizedMeasurements,
    visualizedMeasurementsLimit,
    visualizedMeasurementsColorScale,
    onVisualizedMeasurementsChanged,
    countAdId = 8,
    openData,
    openMedia
  } = props;

  const modelData = model.modelData;

  const dataFields: ModelFields[] = useMemo(() => {
    const fields = model
      .compileForViz(ChartType.TABLE)
      .fields.filter((it: FieldQuery) => !['FILTER', 'SORT'].includes(it.type))
      .map((it: FieldQuery) => it.name)
      .filter((it: FieldQuery['name']) => !excludedDimensions.includes(it));

    const dataFields = fields
      .map((k: FieldQuery['name']) => (modelFields || []).find((it) => k == it.propertyName))
      .filter(Boolean);

    return dataFields?.length ? dataFields : buildPlaceholderDataFields(fields);
  }, [model, modelFields]);

  const columns = useMemo(
    () =>
      dataFields.map((it: ModelFields, i: number) =>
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

  const sort1 = Array.isArray(modelData.sort) ? modelData.sort : [modelData.sort];
  const sortMemo = useMemo(
    () => sort1.map((it) => ({ id: it.field, desc: it.direction == 'DESC' })),
    [objectHash(sort1)]
  );

  const queryResultMemo = useMemo(() => queryResult?.result || [], [queryResult]);

  const placeholderData = useMemo(
    () => getPlaceholderData(dataFields, countAdId),
    [dataFields, countAdId]
  );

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
          newSort.map((it) => ({ field: it.id, direction: it.desc ? 'DESC' : 'ASC' }))
        );
      } else {
        model.setSorting(sort.map((it) => ({ field: it.id, direction: it.desc ? 'DESC' : 'ASC' })));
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

    onVisualizedItemsChanged(
      [...items].sort((a, b) => {
        return rows.findIndex((row) => row.original[modelData.breakdown] === a.breakDown) >
          rows.findIndex((row) => row.original[modelData.breakdown] === b.breakDown)
          ? 1
          : -1;
      })
    );
  };

  const handleAllItemsSelection = (isSelected: boolean) => {
    onAllVisualizedItemsChanged(
      isSelected
        ? table.getSortedRowModel().rows.map((it) => ({
            breakDown: it.original[model.modelData.breakdown]
          }))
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
                selectedKeys={model.modelData.vizMeasurements.TABLE}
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
                          header.column.getCanSort() && 'cursor-pointer select-none',
                          'group flex shrink h-10 px-3 items-center border-b border-neutral-2',
                          'border-t border-r border-neutral-2',
                          isLastHeader ? 'rounded-br' : '',
                          isFirstHeader ? 'border-l border-neutral-2 rounded-bl' : ''
                        )}
                      >
                        <div
                          className={'flex items-center w-full truncate gap-1 h-full'}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          {isFirstHeader ? (
                            <AllItemsSelectionCheckbox
                              isLoading={isLoading}
                              isDisabled={props.disabled}
                              label={header.column.columnDef.meta?.label}
                              visualizedItems={visualizedItems}
                              onChange={handleAllItemsSelection}
                            />
                          ) : (
                            <div
                              className={'flex grow shrink truncate items-center gap-x-2 h-full'}
                            >
                              {nonMetricHeders.includes(header.id) ? null : (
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
                          {isLoading ? null : <ColSorter sortDir={header.column.getIsSorted()} />}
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
                <tr
                  key={row.id}
                  className={classNames('flex w-fit', isLastRow ? '' : 'border-b border-neutral-2')}
                >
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
                                color={visualizedItemsColorScale(row.original[modelData.breakdown])}
                                breakdown={modelData.breakdown}
                                visualizedItems={visualizedItems}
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
                              {modelData.breakdown !== Breakdown.AD_ID &&
                                row.original.countAdId && (
                                  <span className='text-gray-500'>
                                    {row.original.countAdId}{' '}
                                    {pluralize(row.original.countAdId, 'ad')}
                                  </span>
                                )}
                              {/*{modelData.breakdown === Breakdown.AD_ID*/}
                              {/*  ? row.original.adName && (*/}
                              {/*      <>*/}
                              {/*        <span className='truncate font-medium'>*/}
                              {/*          {row.original.adName}*/}
                              {/*        </span>*/}
                              {/*        <span className={'text-gray-500 text-xs my-0.5'}>*/}
                              {/*          {flexRender(cell.column.columnDef.cell, cell.getContext())}*/}
                              {/*        </span>*/}
                              {/*      </>*/}
                              {/*    )*/}
                              {/*  : row.original.countAdId && (*/}
                              {/*      <>*/}
                              {/*        <span className={'truncate font-medium'}>*/}
                              {/*          {flexRender(cell.column.columnDef.cell, cell.getContext())}*/}
                              {/*        </span>*/}
                              {/*        <span className='text-gray-500 text-sm'>*/}
                              {/*          {row.original.countAdId}{' '}*/}
                              {/*          {pluralize(row.original.countAdId, 'ad')}*/}
                              {/*        </span>*/}
                              {/*      </>*/}
                              {/*    )}*/}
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
