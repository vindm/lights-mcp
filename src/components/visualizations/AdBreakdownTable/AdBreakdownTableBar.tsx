import type { Table } from '@tanstack/table-core';
import React, { UIEventHandler, forwardRef } from 'react';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import type { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { MeasurementsSelect } from './MeasurementsSelect';
import { getHeaderSize } from './utils';

export const AdBreakdownTableBar = forwardRef<
  HTMLDivElement,
  {
    columns: AdBreakdownSpecs['columns'];
    setColumns: AdBreakdownModel['setColumns'];
    table: Table<any>;
    width: number;
    measurementOptions: MetricsDropdownOption[];
    onScroll: UIEventHandler<HTMLDivElement>;
  }
>((props, ref) => {
  const { table, columns, setColumns, measurementOptions, width, onScroll } = props;
  const headerGroups = table.getHeaderGroups();

  return (
    <div ref={ref} onScroll={onScroll} className={'overflow-x-auto no-scrollbar pr-4 lg:pr-10'}>
      <div
        className='flex gap-1 bg-gray-50 border border-b-0 border-l-0 border-neutral-2 rounded-t'
        style={{
          width:
            headerGroups.reduce(
              (acc, headerGroup) =>
                acc +
                headerGroup.headers.reduce(
                  (acc, header, i) => acc + getHeaderSize(i, headerGroup.headers, width),
                  0
                ),
              0
            ) || '100%'
        }}
      >
        <div className={'sticky left-0 z-20 p-2 border-l rounded-t'}>
          <MeasurementsSelect
            columns={columns}
            setColumns={setColumns}
            options={measurementOptions}
          />
        </div>
      </div>
    </div>
  );
});
