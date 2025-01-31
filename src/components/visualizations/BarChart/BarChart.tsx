import React from 'react';
import { BarChartWrapper } from '#/src/components/visualizations/BarChart/BarChartWrapper';
import { ChartContextProvider } from '#/src/components/visualizations/Chart/ChartContextProvider';
import type { ChartProps } from '#/src/components/visualizations/Chart/types';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { useVisualizationData } from '../useVisualizationData/useVisualizationData';

export const BarChart = React.forwardRef(
  (
    props: ChartProps & {
      stacked?: boolean;
      model: AdBreakdownModel;
    },
    ref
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
      isWidget,
      chartViewportRef,
      layoutMode,
      size = disableScales ? 'xs' : isWidget ? 'sm' : 'md'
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
      adsAccountIds,
      onExclude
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
    const { selectedVisualization, period, timeRangeType, comparePeriod, compareTimeRangeType } =
      modelData.config;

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
        layoutMode={layoutMode}
      >
        <BarChartWrapper
          id={id}
          size={size}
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
          isStatic={isStatic}
          isWidget={isWidget}
          disableUI={disableUI}
          disableScales={disableScales}
          openData={openData}
          openMedia={openMedia}
          onExclude={onExclude}
        />
      </ChartContextProvider>
    );
  }
);
