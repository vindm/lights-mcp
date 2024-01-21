'use client';
import React from 'react';
import { classNames, Skeleton } from '#/packages/ui';
import { ReportViewSwitcher } from '#/src/components/Report/ReportViewSwitcher';
import { ChartType } from '#/src/types/ChartType';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';

export interface ChartLayoutProps {
  children: React.ReactNode;
  model?: AdBreakdownModel;
  chartOptions?: React.ReactNode | React.ReactNode[];
  selectedChartType?: ChartType;
  isEmpty?: boolean;
  isEmptyFiltered?: boolean;
  className?: string;
}

export function ChartLayout(props: ChartLayoutProps) {
  const { className, model, chartOptions, selectedChartType, children, ...rest } = props;

  return (
    <div className={classNames('mt-6', className)} {...rest}>
      <div className='flex items-start p-2 gap-6 border border-neutral-2 bg-gray-50 rounded'>
        {chartOptions || <span className='flex-1' />}
        <Skeleton active={!model}>
          <ReportViewSwitcher
            value={selectedChartType}
            onChange={model?.setChartType.bind(model)}
          />
        </Skeleton>
      </div>
      {children}
    </div>
  );
}
