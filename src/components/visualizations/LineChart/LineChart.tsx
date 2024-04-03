'use client';
import { TickFormatter } from '@visx/axis';
import { scaleTime } from '@visx/scale';
import React from 'react';
import { FormField } from '#/packages/ui';
import {
  XAxisSettings,
  YAxisSettings
} from '#/src/components/visualizations/BarChart/AxisSettings';
import { ChartAxisGuidelines } from '#/src/components/visualizations/Chart/ChartAxisGuidelines';
import { ChartYAxis } from '#/src/components/visualizations/Chart/ChartYAxis';
import { createYScale } from '#/src/components/visualizations/Chart/scale/createYScale';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { LineChartBody, tickWidth } from '#/src/components/visualizations/LineChart/LineChartBody';
import { LineChartLegend } from '#/src/components/visualizations/LineChart/LineChartLegend';
import { axisTickFormat } from '#/src/components/visualizations/LineChart/uitls';
import { hoveredCircleWidth } from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import { useChartSettingsModel } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import {
  AdBreakdownChartSettingsModel,
  AxisType,
  XAxisType,
  YAxisType
} from '#/src/types/AdBreakdownChartSettingsModel';
import type { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { TimeBucketSelect } from './/TimeBucketSelect';
import { LineChartContext } from './LineChartContext';
import { MeasurementSelect } from './MeasurementSelect';
import type { Data, Series } from './types';
import { usePlaceholder } from './usePlaceholder';
import { ChartLayout } from '../Chart/ChartLayout';
import { useRowsColorScale } from '../useColorScale';
import { IVisualizationData, useVisualizationData } from '../useVisualizationData';
import { placeholderColorScale } from '../utils';

export const LineChart = (props: ChartProps & { model: AdBreakdownModel }) => {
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

  const settingsModel = useChartSettingsModel({ model });

  const topAxisSettings = settingsModel.modelValue[AxisType.X][XAxisType.TOP] || {};
  const leftAxisSettings = settingsModel.modelValue[AxisType.Y][YAxisType.LEFT] || {};

  const xKey = xAxisColumns?.[0] || loadedBreakdown;

  const seriesColumn = visualization.columns.find(
    (column) => column.propertyName === xKey
  ) as AdBreakdownSpecsColumn;

  return (
    <ChartLayout
      width={width}
      height={height}
      className='overflow-x-auto overflow-y-hidden'
      selectedChartType={ChartType.LINE}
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
          <MeasurementSelect
            selectedColumns={selectedColumns}
            setSelectedColumns={setSelectedColumns}
            options={measurementOptions}
          />
          <TimeBucketSelect model={model} seriesColumn={seriesColumn} />
        </div>
      }
    >
      <LineChartLayout
        id={id}
        data={data}
        keys={keys}
        settingsModel={settingsModel}
        modelFields={modelFields}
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
        openData={openData}
        openMedia={openMedia}
      />
    </ChartLayout>
  );
};

export const LineChartLayout = (
  props: Omit<ChartProps, 'data'> &
    Pick<
      IVisualizationData,
      | 'data'
      | 'keys'
      | 'selectedRows'
      | 'loadedBreakdown'
      | 'showPlaceholder'
      | 'includeThumbnail'
      | 'xAxisColumns'
      | 'yAxisColumns'
      | 'seriesAxisColumns'
    > & {
      settingsModel: AdBreakdownChartSettingsModel;
      colorScale: (key: string, index?: number) => string;
    }
) => {
  const {
    data: loadedData,
    keys: loadedKeys,
    settingsModel,
    width,
    height,
    modelFields,
    measurementOptions,
    openMedia,
    openData,
    countAdId,
    showPlaceholder,
    loadedBreakdown,
    includeThumbnail,
    xAxisColumns,
    yAxisColumns,
    seriesAxisColumns,
    selectedRows,
    colorScale
  } = props;

  const topAxisSettings = settingsModel.modelValue[AxisType.X][XAxisType.TOP] || {};
  const leftAxisSettings = settingsModel.modelValue[AxisType.Y][YAxisType.LEFT] || {};

  const firstYLeftAxisKey = leftAxisSettings.keys?.[0];

  const xKey = 'dateStart';
  const yKey = yAxisColumns?.[0] as string;
  const seriesKey = seriesAxisColumns?.[0] as string;

  const placeholder = usePlaceholder({
    count: countAdId || selectedRows?.length || 8,
    breakdown: loadedBreakdown,
    yAxisColumns
  });

  console.log({ placeholder, loadedData, xAxisColumns });

  const keys = (showPlaceholder ? placeholder.keys : loadedKeys) as string[];
  const data: Data[] = (showPlaceholder ? placeholder.data : loadedData).map((item: Data) => ({
    ...item,
    [xKey]: new Date(item[xKey]).getTime()
  }));

  const series: Series[] = keys.map((k) => {
    const values = data.filter((d) => d[seriesKey] === k);

    const d: { x: Date; y: number }[] = values.map((d) => ({
      x: d[xKey],
      y: d[yKey]
    }));

    d.sort((a, b) => Number(a.x) - Number(b.x));

    return { key: k, thumbnailUrl: values?.[0]?.thumbnailUrl, data: d };
  });

  const xDomain = Array.from(new Set((data || []).map((d) => d[xKey] as number))).sort(
    (a, b) => Number(a) - Number(b)
  );

  const margin = { top: 54, bottom: 40, left: 45, right: hoveredCircleWidth };
  const dynamicWidth = Math.max(
    Math.max(keys.length * tickWidth + margin.right, width - margin.left),
    keys.length * 100 + (keys.length - 1) * 24
  );
  const footerHeight = includeThumbnail ? 102 : 65;
  const dynamicHeight = height - footerHeight;

  const xMax = dynamicWidth - margin.right;
  const yMax = dynamicHeight - margin.top - margin.bottom;

  const xScale = scaleTime<number>({
    domain: [xDomain[0], xDomain[xDomain.length - 1]],
    range: [0, xMax]
  });

  const numTicks = 6;
  const yScale = createYScale({
    valueKey: yKey,
    data,
    yMax,
    numTicks,
    leftAxisKeys: leftAxisSettings.keys,
    leftAxisScaleType: leftAxisSettings.scale
  });

  console.log({
    yKey,
    data,
    yMax,
    numTicks,
    leftAxisKeys: leftAxisSettings.keys,
    leftAxisScaleType: leftAxisSettings.scale
  });

  const firstMeasurementLabel = measurementOptions?.find((it) => it.value === yKey)?.label || '';

  const contextValue = {
    data,
    breakdown: loadedBreakdown,
    includeThumbnail,
    openData,
    openMedia
  };

  return (
    <LineChartContext.Provider value={contextValue}>
      <div className={'flex w-full overflow-hidden'}>
        {firstYLeftAxisKey ? (
          <ChartYAxis
            top={margin.top}
            left={margin.left}
            width={margin.left}
            height={height}
            scale={yScale}
            axisKeys={leftAxisSettings.keys}
            showPlaceholder={showPlaceholder}
            modelFields={modelFields}
            settingsModel={settingsModel}
            tickFormat={((v) => axisTickFormat(yKey, v, modelFields)) as TickFormatter<unknown>}
          />
        ) : null}

        <div className={'overflow-x-auto relative z-10'}>
          <ChartAxisGuidelines
            left={0}
            top={margin.top}
            width={xMax}
            height={height}
            yLeftScale={leftAxisSettings.guidelines && yScale}
            xBottomScale={topAxisSettings.guidelines && xScale}
          />
          <LineChartBody
            data={data}
            xKey={xKey}
            yKey={yKey}
            series={series}
            xScale={xScale}
            yScale={yScale}
            xDomain={xDomain}
            margin={margin}
            dynamicWidth={dynamicWidth}
            dynamicHeight={dynamicHeight}
            yMax={yMax}
            showPlaceholder={showPlaceholder}
            colorScale={colorScale}
            modelFields={modelFields}
            firstMeasurementLabel={firstMeasurementLabel}
          />

          <LineChartLegend
            data={data}
            keys={keys}
            margin={margin}
            dynamicWidth={dynamicWidth}
            showPlaceholder={showPlaceholder}
            colorScale={colorScale}
          />
        </div>
      </div>
    </LineChartContext.Provider>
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
          <XAxisSettings settingsModel={settingsModel} type={XAxisType.TOP} />
        </FormField>

        <FormField
          label={<span className={'text-sm font-medium text-gray-600'}>Left Y-Axis</span>}
          className={'pt-4 gap-y-4'}
        >
          <YAxisSettings settingsModel={settingsModel} type={YAxisType.LEFT} />
        </FormField>
      </div>
    </>
  );
};
