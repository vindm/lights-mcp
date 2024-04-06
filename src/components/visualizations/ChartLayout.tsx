'use client';
import React, { useState } from 'react';
import { LoaderOverlay, Skeleton, classNames } from '#/packages/ui';
import { ChartNotReady } from '#/src/components/visualizations/ChartNotReady';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import type { ChartType } from '#/src/types/ChartType';
import { ChartSwitcher } from './ChartSwitcher';
import { Failed, NoColumnsSelected, NoRowsSelected } from './EmptyChart';
import { EmptyFilteredChart } from './EmptyFilteredChart';

export interface ChartLayoutProps extends React.ComponentProps<'div'> {
  adsAccountId?: AdBreakdownSpecs['config']['adsAccountId'];
  selectedRows?: AdBreakdownSpecs['config']['selectedRows'];
  selectedColumns?: string[];
  chartOptions?: React.ReactNode | React.ReactNode[];
  selectedChartType?: ChartType;
  data?: AdBreakdownResult;
  isDataEmpty?: boolean;
  isDataError?: boolean;
  isDataLoading?: boolean;
  isEmpty?: boolean;
  isEmptyFiltered?: boolean;
  isLoading?: boolean;
  isProcessing?: boolean;
  isInitialLoading?: boolean;
  showPlaceholder?: boolean;
  width?: number;
  height?: number;
  setChartType?: (chart: ChartType) => void;
}

export const ChartLayout = React.memo((props: ChartLayoutProps) => {
  const {
    adsAccountId,
    chartOptions,
    selectedRows,
    selectedColumns,
    selectedChartType,
    children,
    className,
    style,
    width,
    height,
    isEmpty,
    isEmptyFiltered,
    isLoading,
    data,
    isDataLoading,
    isDataError,
    isDataEmpty,
    isInitialLoading = (isLoading || isDataLoading) && !isEmpty,
    setChartType,
    ...rest
  } = props;

  const noRows = selectedChartType && !isDataLoading && selectedRows?.length === 0;
  const noColumns = selectedChartType && !isDataLoading && !selectedColumns?.length;

  const isImporting = !isDataLoading && (isDataEmpty || isDataError) && !data?.completed;
  const [isImportAnimationReady, setIsImportAnimationReady] = useState(false);

  const showStatusMsg = noRows || noColumns || isDataError;
  const showLoader = isLoading && (!(isEmpty || isEmptyFiltered) || showStatusMsg);
  const showInitialLoader = isImporting && !isImportAnimationReady;

  return (
    <div className={classNames('mt-6')} {...rest}>
      <div className='flex items-start p-2 gap-6 border border-neutral-2 bg-gray-50 rounded justify-between max-sm:flex-col-reverse'>
        {chartOptions || <Skeleton size={'sm'} width={'150px'} />}
        <Skeleton active={!setChartType}>
          <ChartSwitcher value={selectedChartType} onChange={setChartType} />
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
        <LoaderOverlay isLoading={showLoader} isInitialLoading={showInitialLoader} />

        {isImporting && !isDataLoading ? (
          <ChartNotReady
            key={'not-ready'}
            percentage={data?.percentage}
            onReady={setIsImportAnimationReady}
          />
        ) : isDataError ? (
          <Failed />
        ) : isDataEmpty && !isDataLoading ? (
          <EmptyFilteredChart />
        ) : noColumns && !isDataLoading ? (
          <NoColumnsSelected />
        ) : noRows && !isDataLoading ? (
          <NoRowsSelected />
        ) : showInitialLoader ? null : (
          children
        )}
      </div>
    </div>
  );
});

export default ChartLayout;
