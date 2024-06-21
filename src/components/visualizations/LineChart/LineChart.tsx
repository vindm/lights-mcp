'use client';
import React, { useCallback } from 'react';
import { FormField, MenuKey } from '#/packages/ui';
import { AxisSettingsSection } from '#/src/components/visualizations/Chart/settings/AxisSettings';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { LineChartLayout } from '#/src/components/visualizations/LineChart/LineChartLayout';
import { useVisualizationColorScales } from '#/src/components/visualizations/useVisualizationColorScales';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import type { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { TimeBucketSelect } from './/TimeBucketSelect';
import { MeasurementSelect } from './MeasurementSelect';
import { ChartLayout } from '../Chart/ChartLayout';
import { useVisualizationData } from '../useVisualizationData';

export const LineChart = (props: ChartProps & { model: AdBreakdownModel; stacked?: boolean }) => {
  const {
    id,
    model,
    width,
    height,
    openMedia,
    openData,
    countAdId,
    stacked,
    disabled,
    data: tableData,
    isDataEmpty,
    isDataError,
    isDataLoading
  } = props;

  const {
    isLoading,
    isProcessing,
    data,
    isError,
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

  console.log({
    selectedColumns
  });

  const selectedVisualization = model.modelData.config.selectedVisualization;
  const { setChartType } = model;

  const xColumn = visualization.columns.find(
    (column) => column.propertyName === xAxisColumns?.[0]
  ) as AdBreakdownSpecsColumn;

  const { rowColorScale, columnColorScale } = useVisualizationColorScales({
    selectedRows,
    modelColumns: model.modelData.columns,
    showPlaceholder,
    getAxisFocusedKey: focusedAxes.getAxisFocusedKey,
    selectedVisualization
  });

  const handleSelectMeasurement = useCallback(
    (menuKey?: MenuKey) => {
      setSelectedColumns((selectedColumns) =>
        Array.from(
          new Set([menuKey as AdBreakdownSpecsColumn['propertyName'], ...(selectedColumns || [])])
        )
      );
    },
    [selectedColumns, setSelectedColumns]
  );

  return (
    <ChartLayout
      width={width}
      height={height}
      className='overflow-x-auto overflow-y-hidden'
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
      settingsComponent={Settings}
      chartOptions={
        <div className={'flex flex-1 items-center justify-start gap-x-2'}>
          <MeasurementSelect
            selectedColumn={selectedColumns?.[0]}
            setSelectedColumn={handleSelectMeasurement}
            options={measurementOptions}
          />
          <TimeBucketSelect model={model} seriesColumn={xColumn} />
        </div>
      }
    >
      <LineChartLayout
        id={id}
        data={data}
        keys={selectedRows || []}
        stacked={stacked}
        settingsModel={settingsModel}
        adsAccount={adsAccount}
        modelFieldsMap={modelFieldsMap}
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
        selectedColumns={selectedColumns}
        colorScale={rowColorScale}
        xColorScale={columnColorScale}
        timeBucket={xColumn?.timeBucket || undefined}
        openData={openData}
        openMedia={openMedia}
        getAxisFocusedKey={focusedAxes.getAxisFocusedKey}
        setAxisFocusedKey={focusedAxes.setAxisFocusedKey}
        disableToolTip={focusedAxes.disableToolTip}
      />
    </ChartLayout>
  );
};

const Settings = (props: { settingsModel: AdBreakdownChartSettingsModel }) => {
  const { settingsModel } = props;

  return (
    <div className={'divide-y space-y-4'}>
      <FormField
        label={<span className={'text-sm font-medium text-gray-600'}>Left Axis</span>}
        className={'pt-4 gap-y-4'}
      >
        <AxisSettingsSection axis={AxisAssignment.Y} settingsModel={settingsModel} type={0} />
      </FormField>
      <FormField
        label={<span className={'text-sm font-medium text-gray-600'}>Bottom Axis</span>}
        className={'pt-4 gap-y-4 font-bold'}
      >
        <AxisSettingsSection axis={AxisAssignment.X} settingsModel={settingsModel} type={0} />
      </FormField>
      <FormField
        label={<span className={'text-sm font-medium text-gray-600'}>Series Axis</span>}
        className={'pt-4 gap-y-4 font-bold'}
      >
        <AxisSettingsSection axis={AxisAssignment.SERIES} settingsModel={settingsModel} type={0} />
      </FormField>
    </div>
  );
};
