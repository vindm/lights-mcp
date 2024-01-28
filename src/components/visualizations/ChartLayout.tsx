'use client';
import React from 'react';
import { classNames, LoaderOverlay, Skeleton } from '#/packages/ui';
import { ReportViewSwitcher } from '#/src/components/Report/ReportViewSwitcher';
import { ChartType } from '#/src/types/ChartType';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { EmptyFilteredChart } from '#/src/components/visualizations/EmptyFilteredChart';
import { NoMetricsSelected, NoRowsSelected } from '#/src/components/visualizations/EmptyChart';

export interface ChartLayoutProps {
  children: React.ReactNode;
  model?: AdBreakdownModel;
  chartOptions?: React.ReactNode | React.ReactNode[];
  selectedChartType?: ChartType;
  isEmpty?: boolean;
  isEmptyFiltered?: boolean;
  isLoading?: boolean;
  isInitialLoading?: boolean;
  showPlaceholder?: boolean;
  className?: string;
  width?: number;
  height?: number;
  style?: any;
}

export function ChartLayout(props: ChartLayoutProps) {
  const {
    model,
    chartOptions,
    selectedChartType,
    children,
    className,
    style,
    width,
    height,
    isEmpty,
    isEmptyFiltered,
    isLoading,
    isInitialLoading = isLoading && isEmpty,
    showPlaceholder,
    ...rest
  } = props;

  const noRows = selectedChartType && !model?.modelData.config.selectedRows?.length;
  const noMetrics =
    selectedChartType && !model?.modelData.vizMeasurements[selectedChartType]?.length;

  return (
    <div className={classNames('mt-6')} {...rest}>
      <div className='flex items-start p-2 gap-6 border border-neutral-2 bg-gray-50 rounded'>
        {chartOptions || <span className='flex-1' />}
        <Skeleton active={!model}>
          <ReportViewSwitcher
            value={selectedChartType}
            onChange={model?.setChartType.bind(model)}
          />
        </Skeleton>
      </div>
      <div
        className={classNames('relative', className)}
        style={{
          height: height ? `${height}px` : 'auto',
          width: width ? `${width}px` : 'auto',
          ...style
        }}
      >
        <LoaderOverlay
          isLoading={isLoading && !showPlaceholder}
          isInitialLoading={isInitialLoading}
        />

        {!isLoading && noMetrics ? (
          <NoMetricsSelected />
        ) : !isLoading && noRows ? (
          <NoRowsSelected />
        ) : !isLoading && isEmptyFiltered ? (
          <EmptyFilteredChart />
        ) : (
          children
        )}
      </div>
    </div>
  );
}
