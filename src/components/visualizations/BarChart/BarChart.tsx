import React, { useMemo, useState } from 'react';
import { BarChartLayout } from '#/src/components/visualizations/BarChart/BarChartLayout';
import { ChartLayout } from '#/src/components/visualizations/Chart/ChartLayout';
import type { ChartProps } from '#/src/components/visualizations/Chart/types';
import { getVisualizationColumnKeyGroups } from '#/src/hooks/AdBreakdownModel/visualization/axisColumns';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { AxesSettings } from './AxisSettings';
import { MeasurementsSelect } from './MeasurementsSelect';
import { useColumnsColorScale, useRowsColorScale } from '../useColorScale';
import { useVisualizationData } from '../useVisualizationData';
import { placeholderColorScale } from '../utils';

export const BarChart = (
  props: ChartProps & {
    stacked?: boolean;
    model: AdBreakdownModel;
  }
) => {
  const {
    id,
    model,
    measurementOptions,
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
    showPlaceholder,
    loadedBreakdown,
    includeThumbnail,
    xAxisColumns,
    yAxisColumns,
    selectedRows,
    selectedColumns,
    setSelectedColumns,
    settingsModel
  } = useVisualizationData({
    model,
    disabled
  });

  const { modelFieldsMap } = model;

  const selectedVisualization = model.modelData.config.selectedVisualization;
  const setChartType = model.setChartType;
  const adsAccount = model.getAdsAccount();

  const selectedRowColorScale = useRowsColorScale({
    rows: selectedRows,
    visualization: selectedVisualization
  });
  const selectedColumnColorScale = useColumnsColorScale({
    columns: selectedColumns,
    visualization: selectedVisualization
  });

  const leftAxisKeys = settingsModel.modelValue[AxisAssignment.Y][0]?.keys;
  const rightAxisKeys = settingsModel.modelValue[AxisAssignment.Y][1]?.keys;

  const keyGroups = useMemo<string[][]>(
    () =>
      getVisualizationColumnKeyGroups({
        keys: yAxisColumns,
        axis1Keys: leftAxisKeys,
        axis2Keys: rightAxisKeys,
        modelFieldsMap,
        stacked
      }),
    [yAxisColumns, leftAxisKeys, rightAxisKeys, modelFieldsMap, stacked]
  );

  const colorScale = showPlaceholder ? placeholderColorScale : selectedColumnColorScale;
  const xColorScale = showPlaceholder ? placeholderColorScale : selectedRowColorScale;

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
          selectedColumns={keyGroups}
          value={selectedColumns}
          options={measurementOptions}
          onChange={setSelectedColumns}
          colorScale={colorScale}
        />
      }
    >
      <BarChartLayout
        id={id}
        data={data}
        stacked={stacked}
        keyGroups={keyGroups}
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
        colorScale={colorScale}
        xColorScale={xColorScale}
        openData={openData}
        openMedia={openMedia}
      />
    </ChartLayout>
  );
};
