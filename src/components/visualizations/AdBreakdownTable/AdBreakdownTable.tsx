'use client';
import React, { useMemo } from 'react';
import classNames from 'classnames';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';
import {
  AdBreakdownResult,
  getMeasurementOptions,
  MeasurementOption,
  ModelFields
} from '#/src/api/datamodel';
import { pluralize } from '#/src/utils/pluralize';
import { FieldQuery } from '#/src/types/FieldQuery';
import { objectHash } from '#/src/utils/objectHash';
import { AdBreakdownModel, ChartType } from '#/src/hooks/AdBreakdownModel';
import { Tooltip } from '#/src/components/Tooltip';
import {
  getMetricCardDataFromField,
  MetricCard,
  MetricCardProps
} from '#/src/components/metrics/MetricCard';
import { MetricsDropdown } from '#/src/components/metrics/MetricsDropdown';
import { formatValue } from '#/src/components/visualizations/utils';
import { getCellSize, getFieldDefaultColumnSize, getHeaderSize } from './utils';
import { Thumbnail } from '../Thumbnail';
import { ColSorter } from './ColSorter';
import { ColResizer } from './ColResizer';
import { RowCheckbox } from './RowCheckbox';
import { useScrollSync } from '#/src/hooks/useScrollSync';

const columnHelper = createColumnHelper<any>();

interface AdBreakdownTableProps {
  data?: AdBreakdownResult;
  loading: boolean;
  model: AdBreakdownModel;
  modelFields?: ModelFields[];
  measurementOptions?: MeasurementOption[];
  openData: (item: any) => void;
  width: number;
  itemsSelected: {
    title: string;
    countAdId?: number;
  }[];
  onItemsSelectionChanged: (items: { title: string; countAdId: number }[]) => void;
}

const CELL_PLACEHOLDER = 'LOADING';

export function AdBreakdownTable(props: AdBreakdownTableProps) {
  const { model, modelFields, measurementOptions } = props;
  const modelData = model.modelData;

  const { data: queryResult, loading: isLoading, itemsSelected, onItemsSelectionChanged } = props;

  const dataFields = useMemo(
    () =>
      model
        .compileForViz(ChartType.TABLE)
        .fields.filter((it: FieldQuery) => !['FILTER', 'SORT'].includes(it.type))
        .map((it: FieldQuery) => it.name)
        .filter((it: FieldQuery['name']) => it != 'countAdId' && it != 'thumbnailUrl')
        .map((k: FieldQuery['name']) => (modelFields || []).find((it) => k == it.propertyName))
        .filter(Boolean),
    [model, modelFields]
  );

  const columns = useMemo(
    () =>
      dataFields.map((it: ModelFields, i: number) =>
        columnHelper.accessor(it.propertyName, {
          size: getFieldDefaultColumnSize(i, dataFields, props.width),
          meta: { tip: getMetricCardDataFromField(it) },
          header: () => {
            if (it.propertyName == 'thumbnailUrl') {
              return '';
            }
            return it.name;
          },
          cell: (info) => {
            return formatValue(info.getValue(), it.renderFormat);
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

  const placeholderData = useMemo(() => {
    const placeholderCells = dataFields.reduce(
      (acc: Record<string, string>, field: ModelFields) => ({
        ...acc,
        [field.propertyName]: CELL_PLACEHOLDER
      }),
      {}
    );

    return [placeholderCells, placeholderCells, placeholderCells].filter(Boolean);
  }, [dataFields]);

  const table = useReactTable({
    data: isLoading ? placeholderData : queryResultMemo,
    columns,
    defaultColumn: {
      minSize: 50,
      size: Number.MAX_SAFE_INTEGER,
      maxSize: Number.MAX_SAFE_INTEGER
    },
    columnResizeMode: 'onChange',
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: {
      sorting: sortMemo
    },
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

  const { firstRef, handleScrollFirst, secondRef, handleScrollSecond } = useScrollSync<
    HTMLTableSectionElement,
    HTMLTableSectionElement
  >();

  return (
    <div className='inline-block w-full align-middle border border-neutral-2 rounded'>
      <div className='flex p-2 gap-1 border-b border-neutral-2 bg-gray-50 rounded-t'>
        {measurementOptions && (
          <MetricsDropdown
            selectionMode={'multiple'}
            options={measurementOptions}
            selectedKeys={model.modelData.vizMeasurements.TABLE}
            onSelectionChange={(keys: Selection) => {
              model.setVizMeasurements('TABLE', Array.of(...keys));
            }}
          />
        )}
      </div>
      <div className='relative'>
        <table className='block relative w-full border-spacing-0'>
          <thead
            onScroll={handleScrollFirst}
            ref={firstRef}
            className={'block sticky top-0 w-full z-20 overflow-x-auto no-scrollbar'}
          >
            {headerGroups.map((headerGroup) => (
              <tr key={headerGroup.id} className={'flex w-fit '}>
                {headerGroup.headers.map((header, i) => {
                  const isFirstHeader = i === 0;
                  const isLastHeader = i === headerGroup.headers.length - 1;
                  const tip = header.column.columnDef.meta?.tip as MetricCardProps;

                  return (
                    <>
                      <th
                        key={header.id}
                        data-tooltip-id={`th-tooltip-${header.id}`}
                        style={{ width: getHeaderSize(i, headerGroup.headers, props.width) }}
                        className={classNames(
                          'text-gray-500 hover:bg-gray-50',
                          'bg-white text-left p-0 text-xs font-semibold',
                          isFirstHeader ? 'sticky left-0 z-20' : 'relative'
                        )}
                      >
                        <div
                          className={classNames(
                            header.column.getCanSort() && 'cursor-pointer select-none',
                            'group flex shrink h-10 px-3 items-center border-b border-neutral-2',
                            isLastHeader ? '' : 'border-r border-neutral-2'
                          )}
                        >
                          <div
                            className={classNames('flex items-center w-full truncate gap-1')}
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            {isFirstHeader ? (
                              <div className={'flex gap-x-3 items-center'}>
                                <RowCheckbox
                                  isSelected={itemsSelected.length > 0}
                                  onChange={(isSelected) => {
                                    onItemsSelectionChanged(
                                      isSelected
                                        ? table
                                            .getSortedRowModel()
                                            .rows.slice(0, 8)
                                            .map((it) => it.original)
                                            .map((it) => ({
                                              title: it[model.modelData.breakdown],
                                              countAdId: it.countAdId
                                            }))
                                        : []
                                    );
                                  }}
                                />
                                {itemsSelected.length} {pluralize(itemsSelected.length, 'group')}{' '}
                                selected
                              </div>
                            ) : (
                              <div className={classNames('shrink truncate')}>
                                {flexRender(header.column.columnDef.header, header.getContext())}
                              </div>
                            )}
                            <ColSorter sortDir={header.column.getIsSorted()} />
                          </div>
                          {isLastHeader ? null : (
                            <ColResizer
                              isResizing={header.column.getIsResizing()}
                              onResize={header.getResizeHandler()}
                            />
                          )}
                        </div>
                      </th>

                      {tip ? (
                        <Tooltip
                          id={`th-tooltip-${header.id}`}
                          place={'top'}
                          positionStrategy={'fixed'}
                        >
                          <MetricCard {...tip} />
                        </Tooltip>
                      ) : null}
                    </>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody onScroll={handleScrollSecond} ref={secondRef} className={'block overflow-x-auto'}>
            {rowModel.rows.map((row, rowIndex) => {
              const rowsLength = rowModel.rows.length;
              const isLastRow = rowIndex === rowsLength - 1;
              const isRowSelected = itemsSelected.some(
                (it) => it.title === row.original[modelData.breakdown]
              );
              const handleRowSelection = (isSelected: boolean) =>
                onItemsSelectionChanged(
                  isSelected
                    ? [
                        ...itemsSelected,
                        {
                          title: row.original[modelData.breakdown],
                          countAdId: row.original.countAdId
                        }
                      ]
                    : itemsSelected.filter((it) => it.title !== row.original[modelData.breakdown])
                );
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
                          isFirstCell ? 'sticky left-0 z-10 bg-white' : '',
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
                          <div className={classNames('px-2 py-2 animate-pulse')}>
                            <div className='h-10 bg-secondary-1 rounded-md w-full'></div>
                          </div>
                        ) : isFirstCell ? (
                          <div
                            className='flex shrink cursor-pointer hover:bg-gray-50 px-3 py-2 content-center border-r border-neutral-2 items-center'
                            onClick={() => props.openData(row.original)}
                          >
                            <RowCheckbox
                              className={'mr-3'}
                              isSelected={isRowSelected}
                              onChange={handleRowSelection}
                            />
                            {row.original.thumbnailUrl ? (
                              <Thumbnail
                                className={'w-12 h-12 mr-2'}
                                src={row.original.thumbnailUrl}
                                width={48}
                                height={48}
                              />
                            ) : null}
                            <div className='truncate flex-1 flex flex-col justify-center'>
                              <span className={'truncate font-medium'}>
                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                              </span>
                              {modelData.breakdown !== 'adId' && row.original.countAdId && (
                                <span className='text-gray-500'>
                                  {row.original.countAdId} {pluralize(row.original.countAdId, 'ad')}
                                </span>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div className={classNames('px-3 py-1 flex shrink h-full items-center')}>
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
      </div>
    </div>
  );
}
