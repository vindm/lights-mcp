import { TickFormatter } from '@visx/axis';
import { scaleTime } from '@visx/scale';
import React, { useCallback, useMemo } from 'react';
import { ChartAxisGuidelines } from '#/src/components/visualizations/Chart/ChartAxisGuidelines';
import { ChartYAxis } from '#/src/components/visualizations/Chart/ChartYAxis';
import { createYScale } from '#/src/components/visualizations/Chart/scale/createYScale';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { LineChartBody } from '#/src/components/visualizations/LineChart/LineChartBody';
import { LineChartContext } from '#/src/components/visualizations/LineChart/LineChartContext';
import { LineChartSeriesHorizontalAxis } from '#/src/components/visualizations/LineChart/LineChartSeriesHorizontalAxis';
import { LineChartSeriesVerticalAxis } from '#/src/components/visualizations/LineChart/LineChartSeriesVerticalAxis';
import { LineChartXBottomAxis } from '#/src/components/visualizations/LineChart/LineChartXBottomAxis';
import { Data } from '#/src/components/visualizations/LineChart/types';
import { axisTickFormat, normalizeData } from '#/src/components/visualizations/LineChart/uitls';
import { hoveredCircleWidth } from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import { usePlaceholder } from '#/src/components/visualizations/LineChart/usePlaceholder';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import {
  AdBreakdownModel,
  AdBreakdownSpecsPeriod,
  AxisAssignment,
  TimeBucket
} from '#/src/types/AdBreakdownModel';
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
      timeBucket?: TimeBucket;
      stacked?: boolean;
      adsAccount?: AdsAccount;
      settingsModel: AdBreakdownChartSettingsModel;
      colorScale: (key: string, index?: number) => string;
    }
) => {
  const {
    data: loadedData,
    keys: loadedKeys,
    settingsModel,
    stacked,
    width,
    height,
    adsAccount,
    modelFieldsMap,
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
    colorScale,
    timeBucket
  } = props;

  const leftAxisSettings = settingsModel.modelValue[AxisAssignment.Y][0] || {};
  const bottomAxisSettings = settingsModel.modelValue[AxisAssignment.X][0] || {};
  const seriesAxisSettings = settingsModel.modelValue[AxisAssignment.SERIES][0] || {};

  const firstYLeftAxisKey = leftAxisSettings.keys?.[0];
  const { breakdownAxisOrientation = width < 640 ? 'horizontal' : 'vertical' } = seriesAxisSettings;

  const xKey = xAxisColumns?.[0];
  const yKey = yAxisColumns?.[0] as string;
  const seriesKey = seriesAxisColumns?.[0];

  const focusedSeriesKey = settingsModel.getAxisFocusedKey(AxisAssignment.SERIES);
  const setFocusedSeriesKey = useCallback(
    (focusedKey: any) => settingsModel.setAxisFocusedKey(AxisAssignment.SERIES, focusedKey),
    [settingsModel.setAxisFocusedKey]
  );

  const placeholder = usePlaceholder({
    count: countAdId || selectedRows?.length || 8,
    breakdown: loadedBreakdown,
    yAxisColumns
  });

  const normalizedLoadedData = useMemo(() => normalizeData(loadedData), [loadedData]);
  const normalizedLoadingData = useMemo(() => normalizeData(placeholder.data), [placeholder.data]);

  const keys = (showPlaceholder ? placeholder.keys : loadedKeys) as string[];
  const data: Data[] = showPlaceholder ? normalizedLoadingData : normalizedLoadedData;

  const tickWidth = breakdownAxisOrientation === 'vertical' ? 50 : 70;
  const sidebarWidth = breakdownAxisOrientation === 'vertical' ? 150 : 0;

  const margin = {
    top: 54,
    bottom: 30,
    left: 45,
    right: sidebarWidth
  };

  const bodyWidth = width - margin.left - margin.right;

  const seriesAxisWidth = Math.max(
    Math.max(keys.length * tickWidth + margin.right, bodyWidth),
    keys.length * 100 + (keys.length - 1) * 24
  );

  const dynamicWidth = breakdownAxisOrientation === 'vertical' ? bodyWidth : seriesAxisWidth;

  const footerHeight = breakdownAxisOrientation === 'vertical' ? 0 : includeThumbnail ? 102 : 65;
  const dynamicHeight = height - footerHeight;

  const xMax = dynamicWidth;
  const yMax = dynamicHeight - margin.top - margin.bottom;

  const xDomain = useMemo(
    () =>
      Array.from(new Set((data || []).map((d) => d[xKey] as number))).sort(
        (a, b) => Number(a) - Number(b)
      ),
    [data, xKey]
  );

  const xScale = useMemo(
    () =>
      scaleTime<number>({
        domain: [xDomain[0], xDomain[xDomain.length - 1]],
        range: [0, xMax - hoveredCircleWidth / 2]
      }),
    [xDomain, xMax]
  );

  const yScale = useMemo(
    () =>
      createYScale({
        calcTotal: stacked,
        seriesKey: xKey,
        valueKey: yKey,
        data,
        yMax,
        leftAxisKeys: leftAxisSettings.keys,
        leftAxisScaleType: leftAxisSettings.scale
      }),
    [stacked, xKey, yKey, data, yMax, leftAxisSettings.keys, leftAxisSettings.scale]
  );

  const firstMeasurementLabel = measurementOptions?.find((it) => it.value === yKey)?.label || '';

  const contextValue = {
    data,
    breakdown: loadedBreakdown,
    includeThumbnail,
    adsAccount,
    openData,
    openMedia
  };

  return (
    <LineChartContext.Provider value={contextValue}>
      <div className={'flex w-full h-full overflow-hidden'}>
        {firstYLeftAxisKey ? (
          <ChartYAxis
            top={margin.top}
            left={margin.left}
            width={margin.left}
            height={height}
            scale={yScale}
            axisKeys={leftAxisSettings.keys}
            showPlaceholder={showPlaceholder}
            modelFieldsMap={modelFieldsMap}
            settingsModel={settingsModel}
            tickFormat={
              ((v) =>
                axisTickFormat(
                  yKey,
                  v,
                  modelFieldsMap,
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
              marginTop: `${margin.top}px`
            }}
          >
            <ChartAxisGuidelines
              left={hoveredCircleWidth / 2}
              top={0}
              width={dynamicWidth}
              height={dynamicHeight - margin.bottom - margin.top}
              yLeftScale={leftAxisSettings.guidelines && yScale}
              xBottomScale={bottomAxisSettings.guidelines && xScale}
              xBottomNumTicks={xDomain}
            />

            <LineChartBody
              stacked={stacked}
              keys={keys}
              data={data}
              xKey={xKey}
              yKey={yKey}
              seriesKey={seriesKey}
              focusedKey={focusedSeriesKey}
              setFocusedKey={setFocusedSeriesKey}
              xScale={xScale}
              yScale={yScale}
              width={dynamicWidth}
              height={dynamicHeight - margin.bottom - margin.top}
              colorScale={colorScale}
              firstMeasurementLabel={firstMeasurementLabel}
              showPlaceholder={showPlaceholder}
              timeBucket={timeBucket}
            />
          </div>

          <LineChartXBottomAxis
            top={0}
            left={hoveredCircleWidth / 2}
            width={xMax}
            height={margin.bottom}
            xScale={xScale}
            xDomain={xDomain}
            showPlaceholder={showPlaceholder}
            tickWidth={tickWidth}
          />

          {breakdownAxisOrientation === 'horizontal' ? (
            <LineChartSeriesHorizontalAxis
              data={data}
              keys={keys}
              margin={margin}
              width={dynamicWidth}
              showPlaceholder={showPlaceholder}
              colorScale={colorScale}
              focusedKey={focusedSeriesKey}
              setFocusedKey={setFocusedSeriesKey}
            />
          ) : null}
        </div>

        {breakdownAxisOrientation === 'vertical' ? (
          <LineChartSeriesVerticalAxis
            data={data}
            keys={keys}
            margin={margin}
            top={margin.top}
            left={-hoveredCircleWidth / 2}
            width={margin.right + hoveredCircleWidth}
            height={dynamicHeight - margin.bottom}
            showPlaceholder={showPlaceholder}
            colorScale={colorScale}
            focusedKey={focusedSeriesKey}
            setFocusedKey={setFocusedSeriesKey}
          />
        ) : null}
      </div>
    </LineChartContext.Provider>
  );
};
