import React, { useMemo } from 'react';
import { BarChartLayout } from '#/src/components/visualizations/BarChart/BarChartLayout';
import { ChartLayout } from '#/src/components/visualizations/Chart/ChartLayout';
import type { ChartProps } from '#/src/components/visualizations/Chart/types';
import { useChartSettingsModel } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import { getVisualizationColumnKeyGroups } from '#/src/hooks/AdBreakdownModel/utils/axisColumns';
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
    modelFields,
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
    visualization
  } = useVisualizationData({
    model,
    disabled
  });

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

  const settingsModel = useChartSettingsModel({ model, visualization });
  const leftAxisKeys = settingsModel.modelValue[AxisAssignment.Y][0]?.keys;
  const rightAxisKeys = settingsModel.modelValue[AxisAssignment.Y][1]?.keys;

  const keyGroups = useMemo<string[][]>(
    () =>
      getVisualizationColumnKeyGroups({
        keys: yAxisColumns,
        axis1Keys: leftAxisKeys,
        axis2Keys: rightAxisKeys,
        modelFields,
        stacked
      }),
    [stacked, yAxisColumns, leftAxisKeys, rightAxisKeys, modelFields]
  );

  const colorScale = showPlaceholder ? placeholderColorScale : selectedColumnColorScale;
  const xColorScale = showPlaceholder ? placeholderColorScale : selectedRowColorScale;

  console.log(yAxisColumns, keyGroups, leftAxisKeys, rightAxisKeys);

  return (
    <ChartLayout
      width={width}
      height={height}
      className='flex overflow-x-hidden overflow-y-hidden'
      selectedChartType={selectedVisualization}
      isLoading={isLoading}
      isProcessing={isProcessing}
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
        modelFields={modelFields}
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
