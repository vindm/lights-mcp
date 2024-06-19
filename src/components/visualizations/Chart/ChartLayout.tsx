'use client';
import React, { useState } from 'react';
import { LoaderOverlay, Skeleton, classNames } from '#/packages/ui';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartLayoutSettingButtons } from '#/src/components/visualizations/Chart/ChartLayoutSettingButtons';
import { ChartLayoutSettings } from '#/src/components/visualizations/Chart/ChartLayoutSettings';
import { ChartNotReady } from '#/src/components/visualizations/Chart/ChartNotReady';
import { SideScreen } from '#/src/components/visualizations/Chart/types';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { AdsAccount } from '#/src/types/AdsAccount';
import type { ChartType } from '#/src/types/ChartType';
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
  adsAccount: AdsAccount;
  width?: number;
  height?: number;
  setChartType?: (chart: ChartType) => void;

  settingsModel?: AdBreakdownChartSettingsModel;
  settingsComponent?: React.FC<{ settingsModel: AdBreakdownChartSettingsModel }>;
}

export const ChartLayout = (props: ChartLayoutProps) => {
  const {
    data,
    adsAccount,
    settingsModel,
    settingsComponent,
    chartOptions,
    selectedRows,
    selectedColumns,
    selectedChartType,
    setChartType,
    style,
    width,
    height,
    isError,
    isEmpty,
    isEmptyFiltered,
    isLoading,
    isProcessing,
    isDataLoading,
    isDataError,
    isDataEmpty,
    isInitialLoading = (isLoading || isDataLoading) && !isEmpty,
    className,
    children,
    ...rest
  } = props;

  const [view, setView] = useState<SideScreen | null>(null);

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
    <ChartContext.Provider
      value={{
        adsAccount,
        selectedChartType
      }}
    >
      <div className={classNames('mt-6')} {...rest}>
        <div className='flex items-start p-2 gap-6 border border-neutral-2 bg-gray-50 rounded justify-between max-sm:flex-col-reverse'>
          {chartOptions || <Skeleton size={'sm'} width={'150px'} />}
          <ChartLayoutSettingButtons
            view={view}
            setView={setView}
            selectedChartType={selectedChartType}
            withSettings={Boolean(settingsComponent)}
          />
        </div>

        <div className={classNames('flex', view ? 'space-x-2' : '')}>
          <div
            className={classNames('relative', className)}
            style={{
              height: height ? `${height}px` : 'auto',
              width: width ? `${width}px` : 'auto',
              ...style
            }}
          >
            {isImporting && !isDataLoading ? (
              <ChartNotReady
                key={'not-ready'}
                percentage={data?.percentage}
                onReady={setIsImportAnimationReady}
              />
            ) : isDataError ? (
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

            <LoaderOverlay isLoading={showLoader} isInitialLoading={showInitialLoader} />
          </div>

          <ChartLayoutSettings
            view={view}
            setView={setView}
            settingsModel={settingsModel}
            settingsComponent={settingsComponent}
            selectedChartType={selectedChartType}
            setChartType={setChartType}
          />
        </div>
      </div>
    </ChartContext.Provider>
  );
};

export default ChartLayout;
