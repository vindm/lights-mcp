import React, { memo } from 'react';
import type { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { BarChartWrapper } from '#/src/components/visualizations/BarChart/BarChartWrapper';
import { ChartContextProvider } from '#/src/components/visualizations/Chart/ChartContextProvider';
import type { ChartProps } from '#/src/components/visualizations/Chart/types';
import { useVisualizationData } from '../useVisualizationData/useVisualizationData';

export const BarChart = memo(
  (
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
      isWidget,
      chartViewportRef,
      layoutMode,
      size = disableScales ? 'xs' : isWidget ? 'sm' : 'md',
      focusedExternally,
      focusedXAxisKey,
      focusedSeriesAxisKey,
      setFocusedAxisKey
    } = props;

    const {
      data,
      loadedBreakdowns,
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
    const { selectedVisualization, period, timeRangeType, comparePeriod, compareTo } =
      modelData.config;

    const currency = modelData.config.convertToCurrency ?? model?.adsAccounts?.[0]?.currency;

    return (
      <ChartContextProvider
        id={id}
        adsAccountIds={adsAccountIds}
        selectedChartType={selectedVisualization}
        isWidget={isWidget}
        isStatic={isStatic}
        disableUI={disableUI}
        disableScales={disableScales}
        size={size}
        currency={currency}
        period={period}
        timeRangeType={timeRangeType}
        comparePeriod={comparePeriod}
        compareTo={compareTo}
        chartContainerRef={chartViewportRef}
        layoutMode={layoutMode}
        breakdowns={loadedBreakdowns}
        focusedExternally={focusedExternally}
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
          onExclude={onExclude}
          focusedXAxisKey={focusedXAxisKey}
          focusedSeriesAxisKey={focusedSeriesAxisKey}
          setFocusedAxisKey={setFocusedAxisKey}
          model={model}
          disabled={publicMode}
        />
      </ChartContextProvider>
    );
  }
);
