'use client';
import React from 'react';
import { FormField } from '#/packages/ui';
import { AreaChartLayout } from '#/src/components/visualizations/AreaChart/AreaChartLayout';
import {
  XAxisSettings,
  YAxisSettings
} from '#/src/components/visualizations/BarChart/AxisSettings';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { LineChartLayout } from '#/src/components/visualizations/LineChart/LineChartLayout';
import { TimeBucketSelect } from '#/src/components/visualizations/LineChart/TimeBucketSelect';
import { useChartSettingsModel } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import type { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
// import { TimeBucketSelect } from './/TimeBucketSelect';
// import { MeasurementSelect } from './MeasurementSelect';
import { ChartLayout } from '../Chart/ChartLayout';
import { useRowsColorScale } from '../useColorScale';
import { useVisualizationData } from '../useVisualizationData';
import { placeholderColorScale } from '../utils';

export const AreaChart = (props: ChartProps & { model: AdBreakdownModel }) => {
  const {
    id,
    model,
    width,
    height,
    modelFields,
    measurementOptions,
    openMedia,
    openData,
    countAdId,
    disabled,
    data: tableData,
    isDataEmpty,
    isDataError,
    isDataLoading
  } = props;

  const adsAccount = model.getAdsAccount();

  const {
    isLoading,
    isProcessing,
    data,
    keys,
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
    setSelectedColumns
  } = useVisualizationData({
    model,
    disabled,
    getKeys: ({ selectedRows }) => selectedRows || []
  });

  const selectedVisualization = model.modelData.config.selectedVisualization;
  const setChartType = model.setChartType;

  const selectedRowColorScale = useRowsColorScale({
    rows: selectedRows,
    visualization: selectedVisualization
  });

  const colorScale = showPlaceholder ? placeholderColorScale : selectedRowColorScale;

  const settingsModel = useChartSettingsModel({ model, visualization });

  const xKey = 'dateStart' as string;

  const xColumn = visualization.columns.find(
    (column) => column.propertyName === xKey
  ) as AdBreakdownSpecsColumn;

  console.log(xKey, xColumn);

  return (
    <ChartLayout
      width={width}
      height={height}
      className='overflow-x-auto overflow-y-hidden'
      selectedChartType={selectedVisualization}
      isLoading={isLoading}
      isProcessing={isProcessing}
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
      settingsModel={settingsModel}
      settingsComponent={Settings}
      chartOptions={
        <div className={'flex flex-1 items-center justify-start gap-x-2'}>
          {/*<MeasurementSelect*/}
          {/*  selectedColumns={selectedColumns}*/}
          {/*  setSelectedColumns={setSelectedColumns}*/}
          {/*  options={measurementOptions}*/}
          {/*/>*/}
          <TimeBucketSelect model={model} seriesColumn={xColumn} />
        </div>
      }
    >
      <AreaChartLayout
        id={id}
        data={data}
        keys={keys}
        settingsModel={settingsModel}
        adsAccount={adsAccount}
        modelFields={modelFields}
        measurementOptions={measurementOptions}
        showPlaceholder={showPlaceholder}
        width={width}
        height={height}
        countAdId={countAdId}
        loadedBreakdown={loadedBreakdown}
        includeThumbnail={includeThumbnail}
        xAxisColumns={xAxisColumns}
        yAxisColumns={yAxisColumns}
        seriesAxisColumns={seriesAxisColumns}
        selectedRows={selectedRows}
        colorScale={colorScale}
        openData={openData}
        openMedia={openMedia}
      />
    </ChartLayout>
  );
};

const Settings = (props: { settingsModel: AdBreakdownChartSettingsModel }) => {
  const { settingsModel } = props;

  return (
    <>
      <div className={'divide-y space-y-4'}>
        <FormField
          label={<span className={'text-sm font-medium text-gray-600'}>X-Axis</span>}
          className={'pt-4 gap-y-4 font-bold'}
        >
          <XAxisSettings settingsModel={settingsModel} type={0} />
        </FormField>

        <FormField
          label={<span className={'text-sm font-medium text-gray-600'}>Left Y-Axis</span>}
          className={'pt-4 gap-y-4'}
        >
          <YAxisSettings settingsModel={settingsModel} type={0} />
        </FormField>
      </div>
    </>
  );
};
