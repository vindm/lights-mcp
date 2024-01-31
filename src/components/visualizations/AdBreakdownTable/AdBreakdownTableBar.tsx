import React, { forwardRef, UIEventHandler } from 'react';
import type { Table } from '@tanstack/table-core';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { getHeaderSize } from './utils';
import { MeasurementsSelect } from './MeasurementsSelect';

export const AdBreakdownTableBar = forwardRef<
  HTMLDivElement,
  {
    model: AdBreakdownModel;
    table: Table<any>;
    width: number;
    measurementOptions: MetricsDropdownOption[];
    onScroll: UIEventHandler<HTMLDivElement>;
  }
>((props, ref) => {
  const { model, table, measurementOptions, width, onScroll } = props;
  const headerGroups = table.getHeaderGroups();

  return (
    <div ref={ref} onScroll={onScroll} className={'overflow-x-auto no-scrollbar pr-10'}>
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
          <MeasurementsSelect model={model} options={measurementOptions} />
        </div>
      </div>
    </div>
  );
});
