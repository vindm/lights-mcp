'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ContentItem, ContentItemPublicKey } from '#/packages/content-item';
import { LoaderOverlay, Skeleton, classNames } from '#/packages/ui';
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartLayoutSettingButtons } from '#/src/components/visualizations/Chart/ChartLayoutSettingButtons';
import { ChartLayoutSettings } from '#/src/components/visualizations/Chart/ChartLayoutSettings';
import { ChartNotReady } from '#/src/components/visualizations/Chart/ChartNotReady';
import { SideScreen } from '#/src/components/visualizations/Chart/types';
import { ColorScale } from '#/src/components/visualizations/utils';
import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import type { ChartType } from '#/src/types/ChartType';
import { Failed, FilteredOut, NoColumnsSelected, NoRowsSelected } from './EmptyChart';

export interface ChartLayoutProps extends React.ComponentProps<'div'> {
  id: ContentItem['id'] | ContentItemPublicKey;
  width?: number;
  height?: number;
  size?: 'sm' | 'md' | 'lg';
  noRows: boolean;
  noColumns: boolean;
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
  adsAccountIds?: AdsAccount['id'][];
  columnColorScale?: ColorScale;
  rowColorScale?: ColorScale;
  setChartType?: (chart: ChartType) => void;

  settingsModel?: AdBreakdownChartSettingsModel;
  settingsComponent?: React.FC<{ settingsModel: AdBreakdownChartSettingsModel }>;
  disableUI?: boolean;
  disableScales?: boolean;
  isStatic?: boolean;
  isWidget?: boolean;
  currency?: string;
}

export const ChartLayout: React.FC<ChartLayoutProps> = (props) => {
  const {
    id,
    adsAccountIds,
    settingsModel,
    settingsComponent,
    chartOptions,
    noRows: noSelectedRows,
    noColumns: noSelectedColumns,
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
    isInitialLoading = !(width && width > 0),
    disableScales,
    disableUI = disableScales,
    isWidget = false,
    isStatic = isWidget,
    size = disableScales ? 'xs' : isWidget ? 'sm' : 'md',
    className,
    children,
    currency,
    ...rest
  } = props;

  const [view, setView] = useState<SideScreen | null>(null);

  const adsAccounts = useModelAdsAccounts(id, adsAccountIds);

  const noRows =
    selectedChartType &&
    !isProcessing &&
    !isLoading &&
    !isDataEmpty &&
    !isDataLoading &&
    noSelectedRows;

  const noColumns =
    selectedChartType && !isProcessing && !isLoading && !isDataLoading && noSelectedColumns;

  const noResults =
    (isDataEmpty || isEmpty) && !isProcessing && !isDataLoading && isEmpty && !isLoading;

  const isImporting = isDataSyncCompleted === false && ((isDataEmpty ?? true) || isDataError);
  const [isImportAnimationReady, setIsImportAnimationReady] = useState(
    size === 'md' || size === 'sm' ? false : true
  );

  const showStatusMsg = noRows || noColumns || isDataError || isError;
  const showLoader =
    (isLoading || isProcessing) && !isImporting && !(isEmpty || isEmptyFiltered || showStatusMsg);
  const showInitialLoader = isInitialLoading || (isImporting && !isImportAnimationReady);

  const [disableToolTip, setDisableToolTip] = useState(isStatic);
  const contextValue = useMemo(
    () => ({
      id,
      size,
      isStatic,
      isWidget,
      adsAccountIds,
      disableScales,
      currency: currency ?? adsAccounts?.[0]?.currency,
      selectedChartType,
      disableToolTip,
      setDisableToolTip
    }),
    [
      id,
      size,
      isStatic,
      isWidget,
      adsAccountIds,
      disableScales,
      currency,
      adsAccounts,
      selectedChartType,
      disableToolTip
    ]
  );

  useEffect(() => {
    setDisableToolTip(isStatic);
  }, [isStatic]);

  return (
    <ChartContext.Provider value={contextValue}>
      <div className={classNames(!disableUI && 'mt-6')} data-testid={'chart'} {...rest}>
        {!disableUI && (
          <div className='flex items-start p-2 gap-6 border border-dark-100 bg-neutral-50 rounded justify-between max-sm:flex-col-reverse'>
            {chartOptions || <Skeleton size={'sm'} width={'150px'} />}
            <ChartLayoutSettingButtons
              view={view}
              setView={setView}
              selectedChartType={selectedChartType}
              withSettings={Boolean(settingsComponent)}
            />
          </div>
        )}

        <div className={classNames('flex', view ? 'space-x-2' : '')}>
          <div
            className={classNames('relative', className)}
            style={{
              height: height ? `${height}px` : 'auto',
              width: width && width > 0 ? `${width}px` : '100%',
              ...style
            }}
          >
            {isImporting ? (
              <ChartNotReady
                size={size}
                percentage={dataSyncPercentage}
                onReady={setIsImportAnimationReady}
              />
            ) : isDataError ? (
              <Failed size={size} />
            ) : noResults ? (
              <FilteredOut size={size} />
            ) : noColumns ? (
              <NoColumnsSelected size={size} />
            ) : noRows ? (
              <NoRowsSelected size={size} />
            ) : showInitialLoader ? null : (
              children
            )}

            <LoaderOverlay
              size={'xs'}
              isLoading={showLoader}
              isInitialLoading={showInitialLoader}
              className={disableScales ? '!bg-transparent' : ''}
            />
          </div>

          {isWidget || disableScales || disableUI ? null : (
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
          )}
        </div>
      </div>
    </ChartContext.Provider>
  );
};
