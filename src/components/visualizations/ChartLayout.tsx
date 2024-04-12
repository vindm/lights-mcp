'use client';
import React from 'react';
import { LoaderOverlay, Skeleton, classNames } from '#/packages/ui';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import type { ChartType } from '#/src/types/ChartType';
import { ChartSwitcher } from './ChartSwitcher';
import { Failed, NoMetricsSelected, NoRowsSelected } from './EmptyChart';
import { EmptyFilteredChart } from './EmptyFilteredChart';

export interface ChartLayoutProps extends React.ComponentProps<'div'> {
  model?: AdBreakdownModel;
  chartOptions?: React.ReactNode | React.ReactNode[];
  selectedChartType?: ChartType;
  isEmpty?: boolean;
  isEmptyFiltered?: boolean;
  isDataError?: boolean;
  isDataLoading?: boolean;
  isLoading?: boolean;
  isInitialLoading?: boolean;
  showPlaceholder?: boolean;
  width?: number;
  height?: number;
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
    isDataLoading,
    isDataError,
    showPlaceholder,
    ...rest
  } = props;

  const noRows =
    !isDataLoading && selectedChartType && model?.modelData.config.selectedRows?.length === 0;
  const noMetrics =
    !isDataLoading && selectedChartType && !model?.getAxisColumns(AxisAssignment.Y).length;

  return (
    <div className={classNames('mt-6')} {...rest}>
      <div className='flex items-start p-2 gap-6 border border-neutral-2 bg-gray-50 rounded justify-between max-sm:flex-col-reverse'>
        {chartOptions || <Skeleton size={'sm'} width={'150px'} />}
        <Skeleton active={!model}>
          <ChartSwitcher value={selectedChartType} onChange={model?.setChartType.bind(model)} />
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
          isLoading={!noMetrics && !noRows && isLoading && !showPlaceholder}
          isInitialLoading={!noMetrics && !noRows && isInitialLoading}
        />

        {isDataError ? (
          <Failed />
        ) : noMetrics ? (
          <NoMetricsSelected />
        ) : noRows ? (
          <NoRowsSelected />
        ) : isEmptyFiltered ? (
          <EmptyFilteredChart />
        ) : (
          children
        )}
      </div>
    </div>
  );
}
