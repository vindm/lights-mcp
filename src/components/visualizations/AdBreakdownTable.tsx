'use client';
import React, { useLayoutEffect, useMemo } from 'react';
import classNames from 'classnames';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';
import { NumericFormat } from 'react-number-format';
import { PencilIcon } from '@heroicons/react/24/outline';
import { ArrowSmallDownIcon, ArrowSmallUpIcon, PlusIcon } from '@heroicons/react/20/solid';
import { getMeasurementOptions, useGetQueryResult } from '#/src/api/datamodel';
import { pluralize } from '#/src/utils/pluralize';
import { Dropdown, DropdownMenu } from '#/src/components/Dropdown';
import { objectHash } from '../../utils/objectHash';
import { AdBreakdownModel, ChartType } from '../../hooks/AdBreakdownModel';
import { Thumbnail } from './Thumbnail';
import { getCellSize, getFieldDefaultColumnSize, getHeaderSize } from './utils';
import { Checkbox as BasicCheckbox, CheckboxProps } from 'react-aria-components';

const Checkbox: React.FC<CheckboxProps> = (props) => (
  <BasicCheckbox {...props}>
    {({ isSelected }) => (
      <div className='w-5 h-5 border border-neutral-2 rounded flex justify-center items-center'>
        {isSelected ? (
          <svg className='fill-current w-3 h-3' viewBox='0 0 20 20'>
            <path d='M0 11l2-2 5 5L18 3l2 2L7 18z' />
          </svg>
        ) : null}
      </div>
    )}
  </BasicCheckbox>
);

const columnHelper = createColumnHelper<any>();

interface AdBreakdownTableProps {
  model: AdBreakdownModel;
  modelFields?: any[];
  workspaceId: string;
  openData: (item: any) => void;
  width: number;
}

const CELL_PLACEHOLDER = 'LOADING';

const MeasurementMenu = (props) => {
  return (
    <Dropdown
      color={'tertiary'}
      size={'xs'}
      label={
        <>
          Add metric
          <PlusIcon className='h-4 w-4 text-gray-500' />
        </>
      }
    >
      <DropdownMenu
        selectionMode={'multiple'}
        selectedKeys={props.modelData.vizMeasurements.TABLE}
        onSelectionChange={(v) => {
          props.model.setVizMeasurements('TABLE', Array.of(...v));
        }}
        items={props.options.map((option) => ({
          id: option.value,
          label: option.label
        }))}
      />
    </Dropdown>
  );
};

export function AdBreakdownTable(props: AdBreakdownTableProps) {
  const model = props.model;
  const modelData = model.modelData;
  const measurementOptions = getMeasurementOptions(props.modelFields);

  const { data: queryResult, loading: isLoading, itemsSelected, onItemsSelectionChanged } = props;

  const dataFields = model
    .compileForViz(ChartType.TABLE)
    .fields.filter((it) => !['FILTER', 'SORT'].includes(it.type))
    .map((it) => it.name)
    .filter((it) => it != 'countAdId' && it != 'thumbnailUrl')
    .map((k) => (props.modelFields || []).find((it) => k == it.propertyName))
    .filter(Boolean);

  const columns = dataFields.map((it, i) =>
    columnHelper.accessor(it.propertyName, {
      size: getFieldDefaultColumnSize(i, it, dataFields, props.width),
      header: () => {
        if (it.propertyName == 'thumbnailUrl') {
          return '';
        }
        return it.name;
      },
      cell: (info) => {
        if (it.renderFormat == 'IMAGE') {
          return (
            <img src={info.getValue()} className='w-12 h-12 inline-block max-w-none rounded-md' />
          );
        }
        if (it.renderFormat == 'USD') {
          return (
            <NumericFormat
              displayType='text'
              prefix={'$'}
              value={Math.round(info.getValue())}
              thousandsGroupStyle='thousand'
              thousandSeparator=','
            />
          );
        }
        if (it.renderFormat == 'PERCENTAGE') {
          return (
            <NumericFormat
              displayType='text'
              value={Math.round(info.getValue())}
              suffix={'%'}
              thousandsGroupStyle='thousand'
              thousandSeparator=','
            />
          );
        }
        if (it.renderFormat == 'NUMBER') {
          return (
            <NumericFormat
              displayType='text'
              value={Math.round(info.getValue())}
              thousandsGroupStyle='thousand'
              thousandSeparator=','
            />
          );
        }
        if (it.renderFormat == 'URL') {
          return info.getValue().replace(/^(https?:\/\/)?(www.?)?/, '');
        }

        return info.getValue() || '- None -';
      }
    })
  );
  const sort1 = Array.isArray(modelData.sort) ? modelData.sort : [modelData.sort];
  const sortMemo = useMemo(
    () => sort1.map((it) => ({ id: it.field, desc: it.direction == 'DESC' })),
    [objectHash(sort1)]
  );

  const queryResultMemo = useMemo(() => {
    const placeholderCells =
      isLoading &&
      columns.reduce((acc, col) => ({ ...acc, [col.accessorKey]: CELL_PLACEHOLDER }), {});

    return (
      queryResult?.result || [placeholderCells, placeholderCells, placeholderCells].filter(Boolean)
    );
  }, [queryResult, isLoading]);

  const table = useReactTable({
    data: queryResultMemo,
    columns,
    defaultColumn: {
      minSize: 0,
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

  return (
    <div className='inline-block w-full align-middle border border-neutral-2 rounded'>
      <div className='flex p-2 gap-1 border-b border-neutral-2 bg-gray-50 rounded-t'>
        {measurementOptions && (
          <MeasurementMenu options={measurementOptions} model={model} modelData={modelData} />
        )}
      </div>
      <div className='flex shrink overflow-y-hidden'>
        <table className='border-spacing-0 min-w-full'>
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className={'flex'}>
                {headerGroup.headers.map((header, i) => (
                  <th
                    style={{
                      width: getHeaderSize(i, headerGroup, header, props.width)
                    }}
                    key={header.id}
                    className={classNames(
                      'text-gray-600 hover:bg-gray-50',
                      'sticky top-0  bg-white text-left truncate p-0 text-xs font-semibold',
                      i === 0 ? 'left-0 z-20' : 'z-10'
                    )}
                  >
                    {header.isPlaceholder ? null : (
                      <div
                        className={classNames(
                          header.column.getCanSort() && 'cursor-pointer select-none',
                          'group flex shrink h-10 px-3 items-center border-b border-neutral-2',
                          i === headerGroup.headers.length - 1 ? '' : 'border-r border-neutral-2'
                        )}
                      >
                        <div
                          className={classNames('flex items-center w-full truncate gap-1')}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          <div className={classNames('shrink truncate')}>
                            {flexRender(header.column.columnDef.header, header.getContext())}
                          </div>
                          <div className={classNames('shrink-0')}>
                            {{
                              asc: <ArrowSmallUpIcon className='w-5 h-5 inline-block' />,
                              desc: <ArrowSmallDownIcon className='w-5 h-5 inline-block' />
                            }[header.column.getIsSorted() as string] ?? null}
                          </div>
                        </div>
                        {i === headerGroup.headers.length - 1 ? null : (
                          <div
                            className={classNames(
                              'absolute right-0 top-0 h-full w-1  cursor-col-resize select-none touch-none bg-primary-5',
                              header.column.getIsResizing()
                                ? 'opacity-100 '
                                : 'opacity-0 group-hover:opacity-80'
                            )}
                            onMouseDown={header.getResizeHandler()}
                            onTouchStart={header.getResizeHandler()}
                          />
                        )}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row, rowIndex) => (
              <tr
                key={row.id}
                className={classNames(
                  'flex',
                  rowIndex === table.getRowModel().rows.length - 1
                    ? ''
                    : 'border-b border-neutral-2'
                )}
              >
                {row.getVisibleCells().map((cell, cellIndex) => {
                  console.log(cell.getValue());
                  return (
                    <td
                      key={cell.id}
                      className={classNames(
                        cellIndex === 0 ? 'sticky left-0 z-10 bg-white' : '',
                        rowIndex === table.getRowModel().rows.length - 1
                          ? cellIndex === 0
                            ? 'rounded-bl'
                            : cellIndex === row.getVisibleCells().length - 1
                            ? 'rounded-br'
                            : ''
                          : '',
                        'truncate p-0 text-sm text-gray-900 '
                      )}
                      style={{
                        width: getCellSize(cellIndex, row, cell, props.width)
                      }}
                    >
                      {cell.getValue() === 'LOADING' ? (
                        <div className={classNames('px-2 py-2 animate-pulse')}>
                          <div className='h-10 bg-secondary-1 rounded-md w-full'></div>
                        </div>
                      ) : cellIndex == 0 ? (
                        <div
                          className='flex shrink cursor-pointer hover:bg-gray-50 px-3 py-2 content-center border-r border-neutral-2 items-center'
                          onClick={() => props.openData(row.original)}
                        >
                          <Checkbox
                            className={'mr-3'}
                            isSelected={itemsSelected.includes(row.original[modelData.breakdown])}
                            onChange={(isSelected) =>
                              onItemsSelectionChanged(
                                isSelected
                                  ? [...itemsSelected, row.original[modelData.breakdown]]
                                  : itemsSelected.filter(
                                      (it) => it !== row.original[modelData.breakdown]
                                    )
                              )
                            }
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
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
