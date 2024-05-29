import React from 'react';
import { BarChartLayout } from '#/src/components/visualizations/BarChart/BarChartLayout';
import { ChartLayout } from '#/src/components/visualizations/ChartLayout';
import type { ChartProps } from '#/src/components/visualizations/types';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { MeasurementsSelect } from './MeasurementsSelect';
import { useColumnsColorScale, useRowsColorScale } from '../useColorScale';
import { useVisualizationData } from '../useVisualizationData';
import { placeholderColorScale } from '../utils';

export const BarChart = (
  props: ChartProps & {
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
    setSelectedColumns
  } = useVisualizationData({
    model,
    disabled
  });

  const setChartType = model.setChartType;
  const adsAccount = model.getAdsAccount();

  const selectedRowColorScale = useRowsColorScale({
    rows: selectedRows,
    visualization: ChartType.BAR
  });
  const selectedColumnColorScale = useColumnsColorScale({
    columns: yAxisColumns || [],
    visualization: ChartType.BAR
  });
  const colorScale = showPlaceholder ? placeholderColorScale : selectedColumnColorScale;
  const xColorScale = showPlaceholder ? placeholderColorScale : selectedRowColorScale;

  return (
    <ChartLayout
      width={width}
      height={height}
      className='flex overflow-x-hidden overflow-y-hidden'
      selectedChartType={ChartType.BAR}
      isLoading={isLoading}
      isProcessing={isProcessing}
      isError={isError}
      isEmpty={isEmpty}
      isEmptyFiltered={isEmptyFiltered}
      showPlaceholder={showPlaceholder}
      selectedRows={selectedRows}
      selectedColumns={selectedColumns}
      data={tableData}
      isDataEmpty={isDataEmpty}
      isDataError={isDataError}
      isDataLoading={isDataLoading}
      setChartType={setChartType}
      chartOptions={
        <MeasurementsSelect
          selectedColumns={selectedColumns}
          setSelectedColumns={setSelectedColumns}
          options={measurementOptions}
          colorScale={colorScale}
        />
      }
    >
      <BarChartLayout
        id={id}
        modelFields={modelFields}
        adsAccount={adsAccount}
        data={data}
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
