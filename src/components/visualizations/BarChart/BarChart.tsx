import React from 'react';
import { BarChartWrapper } from '#/src/components/visualizations/BarChart/BarChartWrapper';
import type { ChartProps } from '#/src/components/visualizations/Chart/types';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { useVisualizationData } from '../useVisualizationData';

export const BarChart = (
  props: ChartProps & {
    stacked?: boolean;
    model: AdBreakdownModel;
  }
) => {
  const {
    id,
    model,
    data: initialData,
    isDataEmpty,
    isDataError,
    isDataLoading,
    isDataSyncCompleted,
    dataSyncPercentage,
    countAdId,
    width,
    height,
    stacked,
    publicMode,
    selectedColumns: initialSelectedColumns,
    setSelectedColumns,
    openData,
    openMedia
  } = props;

  const {
    data,
    isError,
    isEmpty,
    isEmptyFiltered,
    isProcessing,
    loadedBreakdown,
    showPlaceholder,
    includeThumbnail,
    xAxisColumns,
    yAxisColumns,
    selectedRows,
    selectedColumns,
    settingsModel,
    adsAccountId
  } = useVisualizationData({
    data: initialData,
    model,
    publicMode,
    enabled: false,
    disabled: isDataEmpty || isDataError,
    selectedColumns: initialSelectedColumns
  });

  const { modelData, setChartType } = model;
  const selectedVisualization = modelData.config.selectedVisualization;

  return (
    <BarChartWrapper
      id={id}
      width={width}
      height={height}
      countAdId={countAdId}
      stacked={stacked}
      adsAccountId={adsAccountId}
      settingsModel={settingsModel}
      allColumns={modelData.columns}
      data={data}
      isError={isError}
      isEmpty={isEmpty}
      isEmptyFiltered={isEmptyFiltered}
      isLoading={isDataLoading}
      isProcessing={isProcessing}
      isDataEmpty={isDataEmpty}
      isDataError={isDataError}
      isDataLoading={isDataLoading}
      isDataSyncCompleted={isDataSyncCompleted}
      dataSyncPercentage={dataSyncPercentage}
      loadedBreakdown={loadedBreakdown}
      showPlaceholder={showPlaceholder}
      includeThumbnail={includeThumbnail}
      xAxisColumns={xAxisColumns}
      yAxisColumns={yAxisColumns}
      selectedRows={selectedRows}
      selectedColumns={selectedColumns}
      setSelectedColumns={setSelectedColumns}
      setChartType={setChartType}
      selectedVisualization={selectedVisualization}
      openData={openData}
      openMedia={openMedia}
    />
  );
};
