'use client';
import React, { useEffect, useMemo, useRef } from 'react';
import classNames from 'classnames';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';
import { AdBreakdownResult, MeasurementOption, ModelFields } from '#/src/api/datamodel';
import { FieldQuery } from '#/src/types/FieldQuery';
import { Breakdown } from '#/src/types/Breakdown';
import { pluralize } from '#/src/utils/pluralize';
import { objectHash } from '#/src/utils/objectHash';
import { AdBreakdownModel, ChartType } from '#/src/hooks/AdBreakdownModel';
import { useScrollSync } from '#/src/hooks/useScrollSync';
import { Tooltip } from '#/src/components/Tooltip';
import {
  getMetricCardDataFromField,
  MetricCard,
  MetricCardProps
} from '#/src/components/metrics/MetricCard';
import { MetricsDropdown } from '#/src/components/metrics/MetricsDropdown';
import { formatValue } from '../utils';
import { ItemVisualized, MeasurementVisualized } from '../types';
import { getCellSize, getFieldDefaultColumnSize, getHeaderSize } from './utils';
import { Thumbnail } from '../Thumbnail';
import { ColSorter } from './ColSorter';
import { ColResizer } from './ColResizer';
import { Checkbox, CheckboxProps } from './Checkbox';

const columnHelper = createColumnHelper<any>();

interface AdBreakdownTableProps {
  data?: AdBreakdownResult;
  loading?: boolean;
  disabled?: boolean;
  model: AdBreakdownModel;
  modelFields?: ModelFields[];
  measurementOptions: MeasurementOption[];
  openData: (item: any) => void;
  width: number;
  visualizedItems: ItemVisualized[];
  visualizedItemsLimit: number;
  visualizedItemsColorScale: (key: string) => string;
  onVisualizedItemsChanged: (items: ItemVisualized[]) => void;
  onAllVisualizedItemsChanged: (items: ItemVisualized[]) => void;
  visualizedMeasurements: MeasurementVisualized[];
  visualizedMeasurementsLimit: number;
  visualizedMeasurementsColorScale: (key: string) => string;
  onVisualizedMeasurementsChanged: (items: MeasurementVisualized[]) => void;
}

const CELL_PLACEHOLDER = 'LOADING';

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
    onVisualizedMeasurementsChanged
  } = props;

  const modelData = model.modelData;

  const dataFields = useMemo(() => {
    const dataFields = model
      .compileForViz(ChartType.TABLE)
      .fields.filter((it: FieldQuery) => !['FILTER', 'SORT'].includes(it.type))
      .map((it: FieldQuery) => it.name)
      .filter((it: FieldQuery['name']) => it != 'countAdId' && it != 'thumbnailUrl')
      .map((k: FieldQuery['name']) => (modelFields || []).find((it) => k == it.propertyName))
      .filter(Boolean);

    return dataFields?.length
      ? dataFields
      : new Array(10).fill('').map((item, i) => ({
          propertyName: `placeholder_${i}`
        }));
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

    return [placeholderCells, placeholderCells, placeholderCells];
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
                              isDisabled={props.disabled}
                              label={header.column.columnDef.meta?.label}
                              visualizedItems={visualizedItems}
                              onChange={handleAllItemsSelection}
                            />
                          ) : (
                            <div
                              className={'flex grow shrink truncate items-center gap-x-2 h-full'}
                            >
                              <MeasurementSelectionCheckbox
                                itemId={header.id}
                                isDisabled={props.disabled}
                                limit={visualizedMeasurementsLimit}
                                visualizedMeasurements={visualizedMeasurements}
                                color={visualizedMeasurementsColorScale(header.id)}
                                onChange={(isSelected) => {
                                  onVisualizedMeasurementsChanged(
                                    isSelected
                                      ? [...visualizedMeasurements, header.id]
                                      : visualizedMeasurements.filter((it) => it !== header.id)
                                  );
                                }}
                              />
                              <div
                                className={'flex flex-1 h-full items-center truncate'}
                                data-tooltip-id={`th-tooltip-${header.id}`}
                              >
                                <span className={'truncate'}>
                                  {flexRender(header.column.columnDef.header, header.getContext())}
                                </span>
                              </div>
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
                          <div className={'px-2 py-2 animate-pulse'}>
                            <div className='h-10 bg-secondary-1 rounded-md w-full'></div>
                          </div>
                        ) : isFirstCell ? (
                          <div
                            className='flex shrink cursor-pointer hover:bg-gray-50 px-3 py-2 content-center border-r border-neutral-2 items-center'
                            onClick={() => props.openData(row.original)}
                          >
                            <ItemSelectionCheckbox
                              className={'mr-3'}
                              item={row.original}
                              isDisabled={props.disabled}
                              limit={visualizedItemsLimit}
                              color={visualizedItemsColorScale(row.original[modelData.breakdown])}
                              breakdown={modelData.breakdown}
                              visualizedItems={visualizedItems}
                              onVisualizedItemsChanged={handleItemSelection}
                            />
                            {row.original.thumbnailUrl ? (
                              <Thumbnail
                                className={'w-12 h-12 mr-2 rounded'}
                                src={row.original.thumbnailUrl}
                                width={48}
                                height={48}
                              />
                            ) : null}
                            <div className='truncate flex-1 flex flex-col justify-center'>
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

const AllItemsSelectionCheckbox: React.FC<
  CheckboxProps & {
    label: string;
    visualizedItems: ItemVisualized[];
    onChange: (isSelected: boolean) => void;
  }
> = (props) => {
  const { label, visualizedItems, onChange, ...rest } = props;

  return label ? (
    <div className={'flex gap-x-2 items-center'}>
      {props.isDisabled ? null : (
        <Checkbox
          color={'black'}
          isSelected={visualizedItems.length > 0}
          onChange={onChange}
          {...rest}
        />
      )}
      {visualizedItems.length} {pluralize(visualizedItems.length, label.toLowerCase() || 'group')}{' '}
      selected
    </div>
  ) : null;
};

const ItemSelectionCheckbox: React.FC<
  CheckboxProps & {
    item: any;
    limit: number;
    color: string;
    breakdown: string;
    visualizedItems: ItemVisualized[];
    onVisualizedItemsChanged: (items: ItemVisualized[]) => void;
  }
> = (props) => {
  const { visualizedItems, onVisualizedItemsChanged, item, color, breakdown, limit, ...rest } =
    props;
  const isSelected = visualizedItems.some((it) => it.breakDown === item[breakdown]);
  const isDisabled = props.isDisabled || (!isSelected && visualizedItems.length >= limit);
  const tooltipId = `item-selection-checkbox-${item[breakdown]}`;

  const handleChange = (isSelected: boolean) => {
    onVisualizedItemsChanged(
      isSelected
        ? [
            ...visualizedItems,
            {
              breakDown: item[breakdown]
            }
          ]
        : visualizedItems.filter((it) => it.breakDown !== item[breakdown])
    );
  };

  return (
    <>
      <Checkbox
        data-tooltip-id={tooltipId}
        {...rest}
        color={color}
        isSelected={isSelected}
        isDisabled={isDisabled}
        onChange={handleChange}
      />
      {isDisabled && !props.isDisabled ? (
        <Tooltip place={'left'} positionStrategy={'fixed'} id={tooltipId}>
          {/*{isSelected ? 'Uncheck to remove from visualizations' : 'Check to add to visualizations'}*/}
          Only {limit} items can be selected
        </Tooltip>
      ) : null}
    </>
  );
};

const MeasurementSelectionCheckbox: React.FC<
  CheckboxProps & {
    visualizedMeasurements: MeasurementVisualized[];
    itemId: string;
    limit: number;
  }
> = (props) => {
  const { visualizedMeasurements, itemId, limit, ...rest } = props;
  const selectionIndex = visualizedMeasurements.indexOf(itemId);
  const isSelected = selectionIndex >= 0;
  const isDisabled = props.isDisabled || (!isSelected && visualizedMeasurements.length >= limit);

  const measurementColor = isSelected ? rest.color : 'primary-5';
  const tooltipId = `item-selection-checkbox-${itemId}`;

  return (
    <>
      <Checkbox
        data-tooltip-id={tooltipId}
        {...rest}
        color={measurementColor}
        isSelected={isSelected}
        isDisabled={isDisabled}
      />
      {isDisabled && !props.isDisabled ? (
        <Tooltip place={'top'} positionStrategy={'fixed'} id={tooltipId}>
          {/*{isSelected ? 'Uncheck to remove from visualizations' : 'Check to add to visualizations'}*/}
          Only {limit} metrics can be selected
        </Tooltip>
      ) : null}
    </>
  );
};
