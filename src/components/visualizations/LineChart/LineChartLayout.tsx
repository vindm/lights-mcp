import { TickFormatter } from '@visx/axis';
import { scaleTime } from '@visx/scale';
import { setHours, setMinutes, setSeconds } from 'date-fns';
import React, { useState } from 'react';
import { ChartAxisGuidelines } from '#/src/components/visualizations/Chart/ChartAxisGuidelines';
import { ChartYAxis } from '#/src/components/visualizations/Chart/ChartYAxis';
import { createYScale } from '#/src/components/visualizations/Chart/scale/createYScale';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { LineChartBody, tickWidth } from '#/src/components/visualizations/LineChart/LineChartBody';
import { LineChartContext } from '#/src/components/visualizations/LineChart/LineChartContext';
import { LineChartSeriesAxis } from '#/src/components/visualizations/LineChart/LineChartSeriesAxis';
import { LineChartXBottomAxis } from '#/src/components/visualizations/LineChart/LineChartXBottomAxis';
import { Data, Series } from '#/src/components/visualizations/LineChart/types';
import { axisTickFormat } from '#/src/components/visualizations/LineChart/uitls';
import { hoveredCircleWidth } from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import { usePlaceholder } from '#/src/components/visualizations/LineChart/usePlaceholder';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { AdsAccount } from '#/src/types/Workspace';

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
      adsAccount?: AdsAccount;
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
    adsAccount,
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

  const leftAxisSettings = settingsModel.modelValue[AxisAssignment.Y][0] || {};
  const bottomAxisSettings = settingsModel.modelValue[AxisAssignment.X][0] || {};

  const firstYLeftAxisKey = leftAxisSettings.keys?.[0];

  const xKey = (xAxisColumns?.[0] || 'dateStart') as string;
  const yKey = yAxisColumns?.[0] as string;
  const seriesKey = (seriesAxisColumns?.[0] || loadedBreakdown) as string;

  const placeholder = usePlaceholder({
    count: countAdId || selectedRows?.length || 8,
    breakdown: loadedBreakdown,
    yAxisColumns
  });

  const keys = (showPlaceholder ? placeholder.keys : loadedKeys) as string[];
  const data: Data[] = (showPlaceholder ? placeholder.data : loadedData).map((item: Data) => ({
    ...item,
    [xKey]: new Date(setSeconds(setMinutes(setHours(item[xKey], 0), 0), 0)).getTime()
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

  console.log(data, series);

  const xDomain = Array.from(new Set((data || []).map((d) => d[xKey] as number))).sort(
    (a, b) => Number(a) - Number(b)
  );

  const margin = { top: 54, bottom: 30, left: 45, right: hoveredCircleWidth };
  const dynamicWidth =
    Math.max(
      Math.max(keys.length * tickWidth + margin.right, width - margin.left),
      keys.length * 100 + (keys.length - 1) * 24
    ) +
    hoveredCircleWidth / 2;
  const footerHeight = includeThumbnail ? 102 : 65;
  const dynamicHeight = height - footerHeight;

  const xMax = dynamicWidth - margin.right;
  const yMax = dynamicHeight - margin.top - margin.bottom;

  const xScale = scaleTime<number>({
    domain: [xDomain[0], xDomain[xDomain.length - 1]],
    range: [0, xMax]
  });

  const yScale = createYScale({
    valueKey: yKey,
    data,
    yMax,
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

  const [focusedKey, setFocusedKey] = useState(null);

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
        ) : null}

        <div
          className={'overflow-x-auto'}
          style={{
            marginLeft: `-${hoveredCircleWidth / 2}px`
          }}
        >
          <div
            className={'relative z-40'}
            style={{
              marginBottom: `-${hoveredCircleWidth / 2}px`,
              marginTop: `${margin.top}px`
            }}
          >
            <ChartAxisGuidelines
              left={hoveredCircleWidth / 2}
              top={0}
              width={dynamicWidth}
              height={dynamicHeight - margin.bottom - margin.top + hoveredCircleWidth / 2}
              yLeftScale={leftAxisSettings.guidelines && yScale}
              xBottomScale={bottomAxisSettings.guidelines && xScale}
              xBottomNumTicks={xDomain}
            />
            <LineChartBody
              data={data}
              xKey={xKey}
              yKey={yKey}
              seriesKey={seriesKey}
              focusedKey={focusedKey}
              setFocusedKey={setFocusedKey}
              series={series}
              xScale={xScale}
              yScale={yScale}
              margin={margin}
              width={width - margin.left + hoveredCircleWidth / 2}
              dynamicWidth={dynamicWidth}
              dynamicHeight={dynamicHeight - margin.top - margin.bottom + hoveredCircleWidth / 2}
              colorScale={colorScale}
              modelFields={modelFields}
              firstMeasurementLabel={firstMeasurementLabel}
            />
          </div>

          <LineChartXBottomAxis
            top={0}
            left={hoveredCircleWidth / 2}
            width={dynamicWidth}
            height={margin.bottom}
            xScale={xScale}
            xDomain={xDomain}
            showPlaceholder={showPlaceholder}
          />
          <LineChartSeriesAxis
            data={data}
            keys={keys}
            margin={margin}
            dynamicWidth={dynamicWidth}
            showPlaceholder={showPlaceholder}
            colorScale={colorScale}
            focusedKey={focusedKey}
            setFocusedKey={setFocusedKey}
          />
        </div>
      </div>
    </LineChartContext.Provider>
  );
};
