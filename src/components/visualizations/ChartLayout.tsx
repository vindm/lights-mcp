'use client';
import React from 'react';
import { ReportViewSwitcher } from '#/src/components/Report/ReportViewSwitcher';
import { AdBreakdownModel } from '#/src/hooks/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { Skeleton } from '#/src/components/Skeleton/Skeleton';
import classNames from 'classnames';

export interface ChartLayoutProps {
  children: React.ReactNode;
  model?: AdBreakdownModel;
  chartOptions?: React.ReactNode | React.ReactNode[];
  selectedChartType?: ChartType;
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
