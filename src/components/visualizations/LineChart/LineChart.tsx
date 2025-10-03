'use client';

import React, { useMemo } from 'react';
import type { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { ChartContextProvider } from '#/src/components/visualizations/Chart/ChartContextProvider';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { LineChartWrapper } from '#/src/components/visualizations/LineChart/LineChartWrapper';
import { buildDataAxisKey } from '#/src/components/visualizations/utils';
import { createPeriod } from '#/src/utils/date/createPeriod';
import { useVisualizationData } from '../useVisualizationData/useVisualizationData';

export const LineChart = (
  props: ChartProps & {
    model: AdBreakdownModel;
    stacked?: boolean;
    gradient?: boolean;
    positive?: boolean;
  }
) => {
  const {
    id,
    model,
    width,
    height,
    openMedia,
    openData,
    countAdId,
    stacked,
    gradient,
    positive,
    publicMode,
    data: initialData,
    isDataEmpty,
    isDataError,
    isDataLoading,
    selectedColumns: initialSelectedColumns,
    setSelectedColumns,
    disableUI,
    disableScales,
    disableGuidelines,
    disabled,
    isStatic,
    isWidget,
    size = disableScales || disableGuidelines ? 'xs' : isWidget ? 'sm' : 'md',
    chartViewportRef,
    layoutMode,
    focusedSeriesAxisKey,
    setFocusedAxisKey,
    shouldUseInitialData
  } = props;

  const {
    isLoading,
    isProcessing,
    data,
    isError,
    isEmpty,
    isEmptyFiltered,
    isDataSyncCompleted,
    dataSyncPercentage,
    showPlaceholder,
    loadedBreakdowns,
    includeThumbnail,
    xAxisColumns,
    yAxisColumns,
    seriesAxisColumns,
    visualization,
    selectedRows,
    selectedColumns,
    settingsModel,
    adsAccountIds,
    onExclude,
    onExcludeOthers
  } = useVisualizationData({
    model,
    publicMode: Boolean(publicMode),
    data: initialData,
    isDataLoading: isDataLoading,
    enabled: !disabled,
    disabled: !isDataLoading && (isDataEmpty || isDataError),
    selectedColumns: initialSelectedColumns,
    disableLoaderWithoutTable: disableScales || disableGuidelines || isWidget,
    shouldUseInitialData
  });

  const { setChartType, setTimeBucket } = model;
  const { selectedVisualization, period, timeRangeType, comparePeriod, compareTo } =
    model.modelData.config;

  const timeBucket = visualization?.columns.find(
    (column) => column.propertyName === xAxisColumns?.[0]
  )?.timeBucket;

  const datePeriod = useMemo(() => createPeriod(period, timeRangeType), [period, timeRangeType]);

  const countByBreakdown = useMemo(
    () =>
      new Map(
        initialData?.result.map((item) => [
          buildDataAxisKey(item, loadedBreakdowns),
          item.countAdId
        ]) || []
      ),
    [initialData, loadedBreakdowns]
  );

  const currency = model.modelData.config.convertToCurrency ?? model?.adsAccounts?.[0]?.currency;

  return (
    <ChartContextProvider
      id={id}
      adsAccountIds={adsAccountIds}
      selectedChartType={selectedVisualization}
      disableUI={disableUI}
      disableScales={disableScales}
      disableGuidelines={disableGuidelines}
      isWidget={isWidget}
      isStatic={isStatic}
      size={size}
      currency={currency}
      period={period}
      timeRangeType={timeRangeType}
      comparePeriod={comparePeriod}
      compareTo={compareTo}
      breakdowns={loadedBreakdowns}
      columns={visualization?.columns || []}
      chartContainerRef={chartViewportRef}
      chartViewportRef={chartViewportRef}
      layoutMode={layoutMode}
    >
      <LineChartWrapper
        id={id}
        width={width}
        height={height}
        countAdId={countAdId}
        stacked={stacked}
        gradient={gradient}
        positive={positive}
        data={data}
        isLoading={isLoading}
        isProcessing={isProcessing}
        isError={isError}
        isEmpty={isEmpty}
        isEmptyFiltered={isEmptyFiltered}
        isDataEmpty={isDataEmpty}
        isDataError={isDataError}
        isDataLoading={isDataLoading}
        isDataSyncCompleted={isDataSyncCompleted}
        dataSyncPercentage={dataSyncPercentage}
        showPlaceholder={showPlaceholder}
        includeThumbnail={includeThumbnail}
        xAxisColumns={xAxisColumns}
        yAxisColumns={yAxisColumns}
        seriesAxisColumns={seriesAxisColumns}
        selectedRows={selectedRows}
        selectedColumns={selectedColumns}
        countByBreakdown={countByBreakdown}
        setSelectedColumns={setSelectedColumns}
        selectedVisualization={selectedVisualization}
        settingsModel={settingsModel}
        adsAccountIds={adsAccountIds}
        timeBucket={timeBucket}
        datePeriod={datePeriod}
        setChartType={setChartType}
        openMedia={openMedia}
        openData={openData}
        onExclude={onExclude}
        onExcludeOthers={onExcludeOthers}
        onTimeBucketChange={setTimeBucket}
        focusedSeriesAxisKey={focusedSeriesAxisKey}
        setFocusedAxisKey={setFocusedAxisKey}
        model={model}
        publicMode={publicMode}
      />
    </ChartContextProvider>
  );
};
