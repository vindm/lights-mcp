'use client';
import React from 'react';
import { ReportViewSwitcher } from '#/src/components/Report/ReportViewSwitcher';

export interface ChartLayoutProps {
  children: React.ReactNode;
  chartOptions?: React.ReactNode | React.ReactNode[];
}

export function ChartLayout(props: ChartLayoutProps) {
  return (
    <div className=''>
      <div className='flex items-start p-2m gap-6 mt-2'>
        {props.chartOptions || <span className='flex-1' />}
        <ReportViewSwitcher
          value={props.selectedChartType}
          onChange={props.model.setChartType.bind(props.model)}
        />
      </div>
      <div className='bg-white'>{props.children}</div>
    </div>
  );
}
