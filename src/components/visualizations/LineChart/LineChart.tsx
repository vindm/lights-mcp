'use client';

import React, { useCallback, useEffect, useMemo } from 'react';
import { useChatWithDataContext } from '#/src/components/ChatWithData/hooks/useChatWithDataContext';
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
    isWidget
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
    adsAccountIds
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

  const { setVisualizationData } = useChatWithDataContext();

  useEffect(() => {
    if (data && !isLoading) {
      setVisualizationData(data);
    }
  }, [data, isLoading, setVisualizationData]);

  const selectedVisualization = model.modelData.config.selectedVisualization;
  const { setChartType } = model;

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
      onTimeBucketChange={handleTimeBucketChange}
      disableUI={disableUI}
      disableScales={disableScales}
      datePeriod={datePeriod}
      isStatic={isStatic}
      isWidget={isWidget}
    />
  );
};
