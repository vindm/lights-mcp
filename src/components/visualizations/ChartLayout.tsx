'use client';
import React, { useState } from 'react';
import { LoaderOverlay, Skeleton, classNames } from '#/packages/ui';
import { ChartNotReady } from '#/src/components/visualizations/ChartNotReady';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import type { ChartType } from '#/src/types/ChartType';
import { ChartSwitcher } from './ChartSwitcher';
import { Failed, FilteredOut, NoColumnsSelected, NoRowsSelected } from './EmptyChart';

export interface ChartLayoutProps
  extends Pick<
      IVisualizationData,
      'isEmptyFiltered' | 'isEmpty' | 'isError' | 'isLoading' | 'isProcessing'
    >,
    React.ComponentProps<'div'> {
  selectedRows?: AdBreakdownSpecs['config']['selectedRows'];
  selectedColumns?: string[];
  chartOptions?: React.ReactNode | React.ReactNode[];
  selectedChartType?: ChartType;
  data?: AdBreakdownResult;
  isDataEmpty?: boolean;
  isDataError?: boolean;
  isDataLoading?: boolean;
  isInitialLoading?: boolean;
  showPlaceholder?: boolean;
  width?: number;
  height?: number;
  setChartType?: (chart: ChartType) => void;
}

export const ChartLayout = React.memo((props: ChartLayoutProps) => {
  const {
    chartOptions,
    selectedRows,
    selectedColumns,
    selectedChartType,
    children,
    className,
    style,
    width,
    height,
    isError,
    isEmpty,
    isEmptyFiltered,
    isLoading,
    isProcessing,
    data,
    isDataLoading,
    isDataError,
    isDataEmpty,
    isInitialLoading = (isLoading || isDataLoading) && !isEmpty,
    setChartType,
    ...rest
  } = props;

  const noRows =
    selectedChartType &&
    !isProcessing &&
    !isLoading &&
    !isDataEmpty &&
    !isDataLoading &&
    selectedRows?.length === 0;
  const noColumns =
    selectedChartType && !isProcessing && !isLoading && !isDataLoading && !selectedColumns?.length;
  const isFilteredOut = isDataEmpty && !isProcessing && !isDataLoading && isEmpty && !isLoading;

  const isImporting = !isDataLoading && (isDataEmpty || isDataError) && data && !data.completed;
  const [isImportAnimationReady, setIsImportAnimationReady] = useState(false);

  const showStatusMsg = noRows || noColumns || isDataError || isError;
  const showLoader =
    (isLoading || isProcessing) && !isImporting && !(isEmpty || isEmptyFiltered || showStatusMsg);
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
        ) : isDataError || isError ? (
          <Failed />
        ) : isFilteredOut ? (
          <FilteredOut />
        ) : noColumns ? (
          <NoColumnsSelected />
        ) : noRows ? (
          <NoRowsSelected />
        ) : showInitialLoader ? null : (
          children
        )}
      </div>
    </div>
  );
});

export default ChartLayout;
