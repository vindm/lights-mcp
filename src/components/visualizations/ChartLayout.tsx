'use client';
import React from 'react';
import { ReportViewSwitcher } from '#/src/components/Report/ReportViewSwitcher';
import { AdBreakdownModel } from '#/src/hooks/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export interface ChartLayoutProps {
  children: React.ReactNode;
  model: AdBreakdownModel;
  chartOptions?: React.ReactNode | React.ReactNode[];
  selectedChartType: ChartType;
}

export function ChartLayout(props: ChartLayoutProps) {
  return (
    <div className='rounded mt-6'>
      <div className='flex items-start p-2 gap-6 border border-neutral-2 bg-gray-50 rounded'>
        {props.chartOptions || <span className='flex-1' />}
        <ReportViewSwitcher
          value={props.selectedChartType}
          onChange={props.model.setChartType.bind(props.model)}
        />
      </div>
      {props.children}
    </div>
  );
}
