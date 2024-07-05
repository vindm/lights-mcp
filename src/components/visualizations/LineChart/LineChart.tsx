'use client';
import React, { useCallback } from 'react';
import { MenuKey } from '#/packages/ui';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { LineChartWrapper } from '#/src/components/visualizations/LineChart/LineChartWrapper';
import { useVisualizationColorScales } from '#/src/components/visualizations/useVisualizationColorScales';
import type { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { AxisAssignment, TimeBucket } from '#/src/types/AdBreakdownModel';
import { getRangeTypeByTimeBucket } from '#/src/utils/date/getTimeBucketByRangeType';
import { useVisualizationData } from '../useVisualizationData';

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
    isDataEmpty,
    isDataError,
    isDataLoading,
    isDataSyncCompleted,
    dataSyncPercentage
  } = props;

  const {
    isLoading,
    isProcessing,
    data,
    isError,
    isEmpty,
    isEmptyFiltered,
    showPlaceholder,
    loadedBreakdown,
    includeThumbnail,
    xAxisColumns,
    yAxisColumns,
    seriesAxisColumns,
    visualization,
    selectedRows,
    selectedColumns,
    setSelectedColumns,
    settingsModel,
    adsAccount,
    measurementOptions
  } = useVisualizationData({
    model,
    publicMode,
    disabled: isDataEmpty || isDataError
  });

  const selectedVisualization = model.modelData.config.selectedVisualization;
  const { setChartType } = model;

  const xColumn = visualization.columns.find(
    (column) => column.propertyName === xAxisColumns?.[0]
  ) as AdBreakdownSpecsColumn;
  const timeBucket = xColumn?.timeBucket;

  const { rowColorScale, columnColorScale } = useVisualizationColorScales({
    selectedRows,
    selectedColumns,
    showPlaceholder,
    selectedVisualization
  });

  const handleMeasurementChange = useCallback(
    (menuKey?: MenuKey) => {
      setSelectedColumns((selectedColumns) =>
        Array.from(
          new Set([menuKey as AdBreakdownSpecsColumn['propertyName'], ...(selectedColumns || [])])
        )
      );
    },
    [selectedColumns, setSelectedColumns]
  );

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
      rowColorScale={rowColorScale}
      columnColorScale={columnColorScale}
      xAxisColumns={xAxisColumns}
      yAxisColumns={yAxisColumns}
      seriesAxisColumns={seriesAxisColumns}
      selectedRows={selectedRows}
      selectedColumns={selectedColumns}
      selectedVisualization={selectedVisualization}
      settingsModel={settingsModel}
      adsAccount={adsAccount}
      measurementOptions={measurementOptions}
      timeBucket={timeBucket}
      setChartType={setChartType}
      openMedia={openMedia}
      openData={openData}
      onTimeBucketChange={handleTimeBucketChange}
      onMeasurementChange={handleMeasurementChange}
    />
  );
};
