'use client';
import React, { useMemo, useState } from 'react';
import { LoaderOverlay, Skeleton, classNames, useWhyDidYouUpdate } from '#/packages/ui';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartLayoutSettingButtons } from '#/src/components/visualizations/Chart/ChartLayoutSettingButtons';
import { ChartLayoutSettings } from '#/src/components/visualizations/Chart/ChartLayoutSettings';
import { ChartNotReady } from '#/src/components/visualizations/Chart/ChartNotReady';
import { SideScreen } from '#/src/components/visualizations/Chart/types';
import { ColorScale } from '#/src/components/visualizations/utils';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { AdsAccount } from '#/src/types/AdsAccount';
import type { ChartType } from '#/src/types/ChartType';
import { Failed, FilteredOut, NoColumnsSelected, NoRowsSelected } from './EmptyChart';

export interface ChartLayoutProps extends React.ComponentProps<'div'> {
  width?: number;
  height?: number;
  selectedRows?: AdBreakdownSpecs['config']['selectedRows'];
  selectedColumns?: string[];
  chartOptions?: React.ReactNode | React.ReactNode[];
  selectedChartType?: ChartType;
  isEmptyFiltered?: boolean;
  isEmpty?: boolean;
  isError?: boolean;
  isLoading?: boolean;
  isProcessing?: boolean;
  isDataEmpty?: boolean;
  isDataError?: boolean;
  isDataLoading?: boolean;
  isDataSyncCompleted?: boolean;
  dataSyncPercentage?: number;
  isInitialLoading?: boolean;
  showPlaceholder?: boolean;
  adsAccount?: AdsAccount;
  columnColorScale?: ColorScale;
  rowColorScale?: ColorScale;
  setChartType?: (chart: ChartType) => void;

  settingsModel?: AdBreakdownChartSettingsModel;
  settingsComponent?: React.FC<{ settingsModel: AdBreakdownChartSettingsModel }>;
}

export const ChartLayout = React.memo((props: ChartLayoutProps) => {
  const {
    adsAccount,
    settingsModel,
    settingsComponent,
    chartOptions,
    selectedRows,
    selectedColumns,
    selectedChartType,
    columnColorScale,
    rowColorScale,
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
    isDataSyncCompleted,
    dataSyncPercentage,
    isInitialLoading = (isLoading || isDataLoading) && !isEmpty,
    className,
    children,
    ...rest
  } = props;

  useWhyDidYouUpdate('ChartLayout', props);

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

  const isImporting =
    !isDataLoading && isDataSyncCompleted === false && (isDataEmpty || isDataError);
  const [isImportAnimationReady, setIsImportAnimationReady] = useState(false);

  const showStatusMsg = noRows || noColumns || isDataError || isError;
  const showLoader =
    (isLoading || isProcessing) && !isImporting && !(isEmpty || isEmptyFiltered || showStatusMsg);
  const showInitialLoader = isImporting && !isImportAnimationReady;

  const { modelFields, modelFieldsMap } = useModelFields(adsAccount?.id);

  const [disableToolTip, setDisableToolTip] = useState(false);
  const contextValue = useMemo(
    () => ({
      adsAccount,
      modelFields,
      modelFieldsMap,
      selectedChartType,
      disableToolTip,
      setDisableToolTip
    }),
    [adsAccount, modelFields, modelFieldsMap, selectedChartType, disableToolTip, setDisableToolTip]
  );

  return (
    <ChartContext.Provider value={contextValue}>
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
                percentage={dataSyncPercentage}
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
            columnColorScale={columnColorScale}
            rowColorScale={rowColorScale}
            settingsModel={settingsModel}
            settingsComponent={settingsComponent}
            selectedChartType={selectedChartType}
            setChartType={setChartType}
          />
        </div>
      </div>
    </ChartContext.Provider>
  );
});
