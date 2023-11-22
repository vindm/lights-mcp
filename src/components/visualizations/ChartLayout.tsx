'use client';
import React from 'react';
import { ReportViewSwitcher } from '#/src/components/Report/ReportViewSwitcher';

export interface ChartLayoutProps {
  children: React.ReactNode;
  chartOptions?: React.ReactNode | React.ReactNode[];
}

export function ChartLayout(props: ChartLayoutProps) {
  return (
    <div className='border border-neutral-2 rounded mt-6 '>
      <div className='flex items-center p-2 gap-6 border-b border-neutral-2 bg-gray-50 rounder-t'>
        {props.chartOptions || <span className='flex-1' />}
        <ReportViewSwitcher
          value={props.selectedChartType}
          onChange={props.model.setChartType.bind(props.model)}
        />
      </div>
      <div className=''>{props.children}</div>
    </div>
  );
}
