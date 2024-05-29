'use client';
import { TickFormatter } from '@visx/axis';
import { scaleLinear, scaleTime } from '@visx/scale';
import React from 'react';
import { ChartAxisY } from '#/src/components/visualizations/ChartAxisY';
import { LineChartBody, tickWidth } from '#/src/components/visualizations/LineChart/LineChartBody';
import { LineChartSeriesAxis } from '#/src/components/visualizations/LineChart/LineChartSeriesAxis';
import { axisTickFormat } from '#/src/components/visualizations/LineChart/uitls';
import { hoveredCircleWidth } from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import { ChartProps } from '#/src/components/visualizations/types';
import type { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { TimeBucketSelect } from './/TimeBucketSelect';
import { LineChartContext } from './LineChartContext';
import { MeasurementSelect } from './MeasurementSelect';
import type { Data, Series } from './types';
import { usePlaceholder } from './usePlaceholder';
import { ChartLayout } from '../ChartLayout';
import { useRowsColorScale } from '../useColorScale';
import { useVisualizationData } from '../useVisualizationData';
import { placeholderColorScale } from '../utils';

export const LineChart = (props: ChartProps & { model: AdBreakdownModel }) => {
  const {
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
    data: loadedData,
    keys: loadedKeys,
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
    setSelectedColumns
  } = useVisualizationData({
    model,
    disabled,
    getKeys: ({ selectedRows }) => selectedRows || []
  });

  const xKey = xAxisColumns?.[0] || loadedBreakdown;
  const yKey = yAxisColumns?.[0] as string;
  const seriesKey = seriesAxisColumns?.[0] as string;

  const selectedRowColorScale = useRowsColorScale({
    rows: selectedRows,
    visualization: ChartType.LINE
  });

  const placeholder = usePlaceholder({
    count: countAdId || selectedRows?.length || 8,
    breakdown: loadedBreakdown,
    model
  });

  const keys = (showPlaceholder ? placeholder.keys : loadedKeys) as string[];
  const data: Data[] = (showPlaceholder ? placeholder.data : loadedData).map((item: Data) => ({
    ...item,
    [xKey]: new Date(item[xKey]).getTime()
  }));

  const colorScale = showPlaceholder ? placeholderColorScale : selectedRowColorScale;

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

  const yScale = scaleLinear<number>({
    domain: [0, Math.max(...(data || []).map((d) => d[yKey]))],
    range: [yMax, 0]
  });

  const firstMeasurementLabel = measurementOptions?.find((it) => it.value === yKey)?.label || '';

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
      setChartType={model.setChartType}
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
      {data?.length ? (
        <LineChartContext.Provider
          value={{
            data,
            breakdown: loadedBreakdown,
            includeThumbnail,
            openData,
            openMedia
          }}
        >
          <div className={'flex w-full overflow-hidden'}>
            <ChartAxisY
              top={margin.top}
              left={margin.left}
              width={margin.left}
              height={height}
              scale={yScale}
              showPlaceholder={showPlaceholder}
              label={firstMeasurementLabel}
              tickFormat={
                ((v) =>
                  axisTickFormat(
                    yKey,
                    v,
                    modelFields,
                    adsAccount?.currency
                  )) as TickFormatter<unknown>
              }
            />

            <div className={'overflow-x-auto relative z-10'}>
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
                adsAccount={adsAccount}
                modelFields={modelFields}
                firstMeasurementLabel={firstMeasurementLabel}
              />

              <LineChartSeriesAxis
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
      ) : null}
    </ChartLayout>
  );
};
