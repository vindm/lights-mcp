'use client';
import React, { useMemo, useState } from 'react';
import classNames from 'classnames';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';
import { NumericFormat } from 'react-number-format';
import { PencilIcon, PhotoIcon } from '@heroicons/react/24/outline';
import { ArrowSmallDownIcon, ArrowSmallUpIcon } from '@heroicons/react/20/solid';
import { getMeasurementOptions, useGetQueryResult } from '#/src/api/datamodel';
import { Dropdown, DropdownMenu } from '#/src/components/Dropdown';
import { objectHash } from '../../utils/objectHash';
import { AdBreakdownModel, ChartType } from '../../hooks/AdBreakdownModel';
import MetricsTags from '#/src/components/MetricsTags';
import { Thumbnail } from '#/src/components/visualizations/Thumbnail';

const columnHelper = createColumnHelper<any>();

interface AdBreakdownTableProps {
  model: AdBreakdownModel;
  modelFields?: any[];
  workspaceId: string;
  openData: (item: any) => void;
}

const MeasurementMenu = (props) => {
  // return (
  //   <MetricsTags
  //     options={props.options}
  //     className='flex-1'
  //     value={props.modelData.vizMeasurements?.TABLE}
  //     disabled={props.disabled}
  //     // colorScale={colorScale}
  //     onChange={props.model.setVizMeasurements.bind(props.model, 'TABLE')}
  //   />
  // );

  return (
    <Dropdown
      color={'secondary'}
      buttonProps={{ flex: true }}
      label={
        <>
          <PencilIcon className='h-4 w-4 mr-1' />
          Change metrics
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
  const { data: queryResult, isLoading } = useGetQueryResult(model, ChartType.TABLE);
  const measurementOptions = getMeasurementOptions(props.modelFields);

  const queryResultMemo = useMemo(() => queryResult?.result || [], [queryResult]);

  const dataFields = model
    .compileForViz(ChartType.TABLE)
    .fields.filter((it) => !['FILTER', 'SORT'].includes(it.type))
    .map((it) => it.name)
    .filter((it) => it != 'countAdId' && it != 'thumbnailUrl')
    .map((k) => (props.modelFields || []).find((it) => k == it.propertyName))
    .filter(Boolean);

  const columns = dataFields.map((it) => {
    return columnHelper.accessor(it.propertyName, {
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
            <span>
              $
              <NumericFormat
                displayType='text'
                value={Math.round(info.getValue())}
                thousandsGroupStyle='thousand'
                thousandSeparator=','
              />
            </span>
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
        return info.getValue() || '- None -';
      }
    });
  });
  const sort1 = Array.isArray(modelData.sort) ? modelData.sort : [modelData.sort];
  const sortMemo = useMemo(
    () => sort1.map((it) => ({ id: it.field, desc: it.direction == 'DESC' })),
    [objectHash(sort1)]
  );
  const table = useReactTable({
    data: queryResultMemo,
    columns,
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
    <div className='-mx-4 -my-2 overflow-x-auto overflow-y-hidden sm:-mx-6 lg:-mx-8'>
      <div className='inline-block w-full py-2 align-middle sm:px-6 lg:px-8'>
        <div className='flex justify-end py-2 gap-1'>
          {measurementOptions && (
            <MeasurementMenu options={measurementOptions} model={model} modelData={modelData} />
          )}
        </div>
        <div className='w-full overflow-x-auto overflow-y-hidden border border-gray-200 rounded-md'>
          <table className='min-w-full divide-y divide-gray-300 bg-gray-50'>
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className='py-2 px-2 text-left text-sm font-semibold text-gray-900'
                    >
                      {header.isPlaceholder ? null : (
                        <div
                          className={classNames(
                            header.column.getCanSort() && 'cursor-pointer select-none',
                            'flex items-center'
                          )}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {{
                            asc: <ArrowSmallUpIcon className='w-5 h-5 ml-1 inline-block' />,
                            desc: <ArrowSmallDownIcon className='w-5 h-5 ml-1 inline-block' />
                          }[header.column.getIsSorted() as string] ?? null}
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className='divide-y divide-gray-200 bg-white'>
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id}>
                  {row.getVisibleCells().map((cell, i) => (
                    <td
                      key={cell.id}
                      className={classNames('whitespace-nowrap p-0 text-sm text-gray-600')}
                    >
                      {i == 0 ? (
                        <div
                          className='cursor-pointer hover:bg-gray-50 p-2 flex content-center'
                          onClick={() => props.openData(row.original)}
                        >
                          <Thumbnail
                            className={'w-12 h-12 mr-2'}
                            src={row.original.thumbnailUrl}
                            width={48}
                            height={48}
                          />
                          <div className='flex-1 flex flex-col justify-center'>
                            <div>{flexRender(cell.column.columnDef.cell, cell.getContext())}</div>
                            {modelData.breakdown !== 'adId' && (
                              <div className='text-gray-400'>{row.original.countAdId} ad</div>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className='px-2 py-1'>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
              {isLoading && (
                <>
                  {[1, 2, 3].map((i) => (
                    <tr className='animate-pulse'>
                      {columns.map((header, index) => (
                        <td className='px-2 py-2'>
                          <div className='h-10 bg-secondary-1 rounded-md w-full'></div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
