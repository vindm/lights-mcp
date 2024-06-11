import React, { useMemo } from 'react';
import { BarChartLayout } from '#/src/components/visualizations/BarChart/BarChartLayout';
import { ChartLayout } from '#/src/components/visualizations/Chart/ChartLayout';
import type { ChartProps } from '#/src/components/visualizations/Chart/types';
import { useVisualizationColorScales } from '#/src/components/visualizations/useVisualizationColorScales';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { MeasurementsSelect } from './MeasurementsSelect';
import { AxesSettings } from '../Chart/settings/AxisSettings';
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
    data: tableData,
    isDataEmpty,
    isDataError,
    isDataLoading,
    countAdId,
    width,
    height,
    stacked,
    disabled,
    openData,
    openMedia
  } = props;

  const {
    data,
    isError,
    isEmpty,
    isEmptyFiltered,
    isLoading,
    isProcessing,
    loadedBreakdown,
    showPlaceholder,
    includeThumbnail,
    xAxisColumns,
    yAxisColumns,
    selectedRows,
    selectedColumns,
    setSelectedColumns,
    settingsModel,
    focusedAxes,
    adsAccount,
    modelFieldsMap,
    measurementOptions
  } = useVisualizationData({
    model,
    disabled
  });

  const { modelData, setChartType } = model;

  const modelColumns = modelData.columns;
  const selectedVisualization = modelData.config.selectedVisualization;

  const { rowColorScale, columnColorScale } = useVisualizationColorScales({
    selectedRows,
    modelColumns,
    showPlaceholder,
    getAxisFocusedKey: focusedAxes.getAxisFocusedKey,
    selectedVisualization
  });

  return (
    <ChartLayout
      width={width}
      height={height}
      className='flex overflow-x-hidden overflow-y-hidden'
      selectedChartType={selectedVisualization}
      isLoading={isLoading}
      isProcessing={isProcessing}
      isError={isError}
      isEmpty={isEmpty}
      isEmptyFiltered={isEmptyFiltered}
      selectedRows={selectedRows}
      selectedColumns={selectedColumns}
      data={tableData}
      isDataEmpty={isDataEmpty}
      isDataError={isDataError}
      isDataLoading={isDataLoading}
      setChartType={setChartType}
      settingsModel={settingsModel}
      settingsComponent={AxesSettings}
      chartOptions={
        <MeasurementsSelect
          allColumns={modelColumns}
          value={selectedColumns}
          options={measurementOptions}
          onChange={(v) => setSelectedColumns(v)}
          colorScale={columnColorScale}
        />
      }
    >
      <BarChartLayout
        id={id}
        data={data}
        stacked={stacked}
        settingsModel={settingsModel}
        modelFieldsMap={modelFieldsMap}
        adsAccount={adsAccount}
        showPlaceholder={showPlaceholder}
        width={width}
        height={height}
        countAdId={countAdId}
        loadedBreakdown={loadedBreakdown}
        includeThumbnail={includeThumbnail}
        xAxisColumns={xAxisColumns}
        yAxisColumns={yAxisColumns}
        selectedRows={selectedRows}
        colorScale={columnColorScale}
        xColorScale={rowColorScale}
        openData={openData}
        openMedia={openMedia}
        getAxisFocusedKey={focusedAxes.getAxisFocusedKey}
        setAxisFocusedKey={focusedAxes.setAxisFocusedKey}
        disableToolTip={focusedAxes.disableToolTip}
      />
    </ChartLayout>
  );
};
