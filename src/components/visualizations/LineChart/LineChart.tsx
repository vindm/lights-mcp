'use client';

import React, { useCallback, useMemo } from 'react';
import { ChartContextProvider } from '#/src/components/visualizations/Chart/ChartContextProvider';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { LineChartWrapper } from '#/src/components/visualizations/LineChart/LineChartWrapper';
import type { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { AxisAssignment, TimeBucket } from '#/src/types/AdBreakdownModel';
import { createPeriodFromRangeType } from '#/src/utils/date/createPeriodFromRangeType';
import { getRangeTypeByTimeBucket } from '#/src/utils/date/getTimeBucketByRangeType';
import { useVisualizationData } from '../useVisualizationData/useVisualizationData';

export const LineChart = (props: ChartProps & { model: AdBreakdownModel; stacked?: boolean }) => {
  const {
    id,
    model,
    width,
    height,
    openMedia,
    openData,
    countAdId,
    stacked,
    publicMode,
    data: initialData,
    isDataEmpty,
    isDataError,
    isDataLoading,
    selectedColumns: initialSelectedColumns,
    setSelectedColumns,
    disableUI,
    disableScales,
    disabled,
    isStatic,
    isWidget,
    chartViewportRef,
    layoutMode,
    size = disableScales ? 'xs' : isWidget ? 'sm' : 'md'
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
    loadedBreakdown,
    includeThumbnail,
    xAxisColumns,
    yAxisColumns,
    seriesAxisColumns,
    visualization,
    selectedRows,
    selectedColumns,
    settingsModel,
    adsAccountIds,
    onExclude
  } = useVisualizationData({
    model,
    publicMode: Boolean(publicMode),
    data: initialData,
    isDataLoading: isDataLoading,
    enabled: !disabled,
    disabled: !isDataLoading && (isDataEmpty || isDataError),
    selectedColumns: initialSelectedColumns,
    disableLoaderWithoutTable: disableScales || isWidget
  });

  const { setChartType } = model;
  const { selectedVisualization, period, timeRangeType, comparePeriod, compareTimeRangeType } =
    model.modelData.config;

  const xColumn = visualization?.columns.find(
    (column) => column.propertyName === xAxisColumns?.[0]
  ) as AdBreakdownSpecsColumn;

  const timeBucket = xColumn?.timeBucket;

  const datePeriod = useMemo(() => {
    const config = model.modelData.config;

    const { period, timeRangeType } = config;
    const finalPeriod = period || createPeriodFromRangeType(timeRangeType);

    return finalPeriod;
  }, [model.modelData.config]);

  const handleTimeBucketChange = useCallback(
    (timeBucket: TimeBucket | null) => {
      const config = model.modelData.config;

      const { period, timeRangeType } = config;
      const dateRange = getRangeTypeByTimeBucket(period, timeRangeType, timeBucket);

      if (dateRange) {
        model.setDateRange(dateRange.period, dateRange.timeRangeType, timeBucket);

        return;
      }

      return (
        xColumn &&
        model.setVisualizationColumns(
          [
            {
              ...xColumn,
              timeBucket
            }
          ],
          AxisAssignment.X
        )
      );
    },
    [model.setVisualizationColumns]
  );

  const countByBreakdown = useMemo(
    () => new Map(initialData?.result.map((item) => [item[loadedBreakdown], item.countAdId]) || []),
    [initialData, loadedBreakdown]
  );

  return (
    <ChartContextProvider
      id={id}
      adsAccountIds={adsAccountIds}
      selectedChartType={selectedVisualization}
      disableScales={disableScales}
      isWidget={isWidget}
      isStatic={isStatic}
      size={size}
      currency={data?.[0]?.currency}
      period={period}
      timeRangeType={timeRangeType}
      comparePeriod={comparePeriod}
      compareTimeRangeType={compareTimeRangeType}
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
        loadedBreakdown={loadedBreakdown}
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
        setChartType={setChartType}
        openMedia={openMedia}
        openData={openData}
        onExclude={onExclude}
        onTimeBucketChange={handleTimeBucketChange}
        disableUI={disableUI}
        disableScales={disableScales}
        datePeriod={datePeriod}
        isStatic={isStatic}
        isWidget={isWidget}
      />
    </ChartContextProvider>
  );
};
