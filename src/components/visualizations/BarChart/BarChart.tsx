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
    isDataLoading: isInitialDataLoading,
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
    openMedia,
    disableUI
  } = props;

  const {
    data,
    isLoading,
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
    isDataLoading: isInitialDataLoading,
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
      data={data}
      isError={isError}
      isEmpty={isEmpty}
      isEmptyFiltered={isEmptyFiltered}
      isLoading={Boolean(isLoading)}
      isProcessing={isProcessing}
      isDataEmpty={isDataEmpty}
      isDataError={isDataError}
      isDataLoading={isLoading}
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
      disableUI={disableUI}
    />
  );
};
