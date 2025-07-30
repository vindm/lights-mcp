'use client';
import { AnimatePresence, motion } from 'framer-motion';
import React, { memo, useContext, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ContentItem, ContentItemPublicKey } from '#/packages/content-item';
import { AdBreakdownChartSettingsModel } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import {
  AdBreakdownModel,
  AdBreakdownSpecsLayoutMode
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { ModelField, isAIDimension } from '#/packages/model-field';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { LoaderOverlay, Skeleton, classNames } from '#/packages/ui';
import { usePageMainSize } from '#/src/components/Page/PageLayout/usePageMainSize';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartLayoutSettingButtons } from '#/src/components/visualizations/Chart/ChartLayoutSettingButtons';
import { ChartLayoutSettings } from '#/src/components/visualizations/Chart/ChartLayoutSettings';
import { ChartNotReady } from '#/src/components/visualizations/Chart/ChartNotReady';
import { SideScreen } from '#/src/components/visualizations/Chart/types';
import { ColorScale } from '#/src/components/visualizations/utils';
import {
  AIDimensionNotEnoughData,
  Failed,
  FilteredOut,
  NoColumnsSelected,
  NoRowsSelected
} from './EmptyChart';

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
  model: AdBreakdownModel;
}

export const ChartLayout: React.FC<ChartLayoutProps> = memo((props) => {
  const {
    // id,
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
    className,
    children,
    // currency,
    timeBucket,
    model,
    ...rest
  } = props;

  const {
    chartContainerRef,
    layoutMode,
    disableScales,
    disableUI = disableScales,
    isWidget,
    // isStatic = isWidget,
    setDisableToolTip
  } = useContext(ChartContext);

  const pageWidth = usePageMainSize().width;
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const size = props.size || (disableScales ? 'xs' : isWidget ? 'sm' : 'md');
  const [view, setView] = useState<SideScreen | null>(null);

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

  const aiDimensionAndNoResults =
    noResults &&
    model.modelData.config.breakdowns.some((breakdown) =>
      isAIDimension(modelFieldsMap?.get(breakdown) as ModelField)
    );

  const isImporting = isDataSyncCompleted === false && ((isDataEmpty ?? true) || isDataError);
  const [isImportAnimationReady, setIsImportAnimationReady] = useState(
    size === 'md' || size === 'sm' ? false : true
  );

  const { isLoading: isModelFieldsLoading } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const showStatusMsg = noRows || noColumns || isDataError || isError;
  const showLoader =
    (isLoading || isProcessing) && !isImporting && !(isEmpty || isEmptyFiltered || showStatusMsg);
  const showInitialLoader = isInitialLoading || (isImporting && !isImportAnimationReady);

  const suggestDifferentTimeFrame = Boolean(
    model?.modelData.segments?.[model.modelData.config.activeTab]?.launchDateWithin
  );

  return (
    <div
      className={classNames('flex flex-col flex-1 overflow-hidden')}
      data-testid={'chart'}
      onPointerEnter={() => setDisableToolTip(false)}
      onPointerLeave={() => setDisableToolTip(true)}
      {...rest}
    >
      <AnimatePresence>
        {!disableUI && height ? (
          <motion.div
            initial={false}
            animate={{
              height: 'auto',
              padding: '8px',
              borderWidth: '1px',
              marginTop: '24px'
            }}
            exit={{
              height: 0,
              padding: 0,
              borderWidth: 0,
              marginTop: 0
            }}
            className={classNames(
              'flex items-start p-2 gap-6 border border-dark-100 bg-neutral-50 rounded justify-between',
              pageWidth <= 800 ? 'flex-col-reverse' : 'max-md:flex-col-reverse'
            )}
          >
            {chartOptions || <Skeleton size={'sm'} width={'150px'} />}
            <ChartLayoutSettingButtons
              view={view}
              setView={setView}
              selectedChartType={selectedChartType}
              withSettings={Boolean(settingsComponent)}
              model={model}
              isModelFieldsLoading={isModelFieldsLoading}
              isDataLoading={isLoading || isProcessing || isDataLoading}
              timeBucket={timeBucket}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
      <div
        className={classNames(
          'flex flex-1 relative',
          view ? 'space-x-2' : '',
          layoutMode === AdBreakdownSpecsLayoutMode.CHART && selectedChartType !== ChartType.GALLERY
            ? 'min-h-[300px]'
            : ''
        )}
      >
        <div
          className={classNames(
            layoutMode === AdBreakdownSpecsLayoutMode.CHART &&
              selectedChartType !== ChartType.GALLERY
              ? classNames('absolute left-0 right-0')
              : 'relative',
            className
          )}
          ref={chartContainerRef}
          style={{
            height: height || height === 0 ? `${height}px` : 'auto',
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
          ) : aiDimensionAndNoResults ? (
            <AIDimensionNotEnoughData size={size} />
          ) : noResults ? (
            <FilteredOut
              size={size}
              message={suggestDifferentTimeFrame ? 'Try another time frame' : undefined}
            />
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
  );
});
