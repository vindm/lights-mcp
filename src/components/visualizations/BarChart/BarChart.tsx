import React, { useEffect } from 'react';
import { useChatWithDataContext } from '#/src/components/ChatWithData/hooks/useChatWithDataContext';
import { BarChartWrapper } from '#/src/components/visualizations/BarChart/BarChartWrapper';
import type { ChartProps } from '#/src/components/visualizations/Chart/types';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { useVisualizationData } from '../useVisualizationData/useVisualizationData';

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
    countAdId,
    width,
    height,
    stacked,
    publicMode,
    selectedColumns: initialSelectedColumns,
    setSelectedColumns,
    openData,
    openMedia,
    isStatic,
    disabled,
    disableUI,
    disableScales,
    isWidget
  } = props;

  const {
    data,
    loadedBreakdown,
    isLoading,
    isError,
    isEmpty,
    isEmptyFiltered,
    isProcessing,
    isDataSyncCompleted,
    dataSyncPercentage,
    showPlaceholder,
    includeThumbnail,
    xAxisColumns,
    yAxisColumns,
    selectedRows,
    selectedColumns,
    settingsModel,
    adsAccountIds
  } = useVisualizationData({
    model,
    publicMode,
    data: initialData,
    isDataLoading,
    enabled: !disabled,
    disabled: isDataEmpty || isDataError,
    selectedColumns: initialSelectedColumns,
    disableLoaderWithoutTable: Boolean(disableScales || isWidget)
  });

  const { modelData, setChartType } = model;
  const selectedVisualization = modelData.config.selectedVisualization;

  const { setVisualizationData } = useChatWithDataContext();

  useEffect(() => {
    if (data && !isLoading) {
      setVisualizationData(data);
    }
  }, [data, isLoading, setVisualizationData]);

  return (
    <BarChartWrapper
      id={id}
      width={width}
      height={height}
      countAdId={countAdId}
      stacked={stacked}
      adsAccountIds={adsAccountIds}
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
      isStatic={isStatic}
      isWidget={isWidget}
      disableUI={disableUI}
      disableScales={disableScales}
    />
  );
};
