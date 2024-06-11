import { TickFormatter } from '@visx/axis';
import { scaleTime } from '@visx/scale';
import React, { useCallback, useDeferredValue, useMemo } from 'react';
import { ChartAxisGuidelines } from '#/src/components/visualizations/Chart/ChartAxisGuidelines';
import { ChartYAxis } from '#/src/components/visualizations/Chart/ChartYAxis';
import { createYScale } from '#/src/components/visualizations/Chart/scale/createYScale';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { LineChartBody } from '#/src/components/visualizations/LineChart/LineChartBody';
import { LineChartSeriesHorizontalAxis } from '#/src/components/visualizations/LineChart/LineChartSeriesHorizontalAxis';
import { LineChartSeriesVerticalAxis } from '#/src/components/visualizations/LineChart/LineChartSeriesVerticalAxis';
import { LineChartXBottomAxis } from '#/src/components/visualizations/LineChart/LineChartXBottomAxis';
import { Data } from '#/src/components/visualizations/LineChart/types';
import { axisTickFormat, normalizeData } from '#/src/components/visualizations/LineChart/uitls';
import { hoveredCircleWidth } from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import { usePlaceholder } from '#/src/components/visualizations/LineChart/usePlaceholder';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { VisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, TimeBucket } from '#/src/types/AdBreakdownModel';
import { AdsAccount } from '#/src/types/AdsAccount';
import { ModelFieldType } from '#/src/types/ModelField';

export const LineChartLayout = (
  props: Omit<ChartProps, 'data'> &
    Pick<
      IVisualizationData,
      | 'data'
      | 'keys'
      | 'selectedRows'
      | 'selectedColumns'
      | 'loadedBreakdown'
      | 'showPlaceholder'
      | 'includeThumbnail'
      | 'xAxisColumns'
      | 'yAxisColumns'
      | 'seriesAxisColumns'
    > &
    Pick<
      VisualizationFocusedAxesState,
      'getAxisFocusedKey' | 'setAxisFocusedKey' | 'disableToolTip'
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
    timeBucket,
    getAxisFocusedKey,
    setAxisFocusedKey,
    disableToolTip
  } = props;

  const leftAxisSettings = settingsModel.modelValue[AxisAssignment.Y][0] || {};
  const bottomAxisSettings = settingsModel.modelValue[AxisAssignment.X][0] || {};
  const seriesAxisSettings = settingsModel.modelValue[AxisAssignment.SERIES][0] || {};

  const { breakdownAxisOrientation = width < 640 ? 'horizontal' : 'vertical' } = seriesAxisSettings;

  const xKey = xAxisColumns?.[0];
  const yKey = yAxisColumns?.[0];
  const seriesKey = seriesAxisColumns?.find(
    (key) =>
      !modelFieldsMap ||
      [ModelFieldType.DIMENSION, ModelFieldType.CUSTOM_DIMENSION].includes(
        modelFieldsMap?.get(key)?.fieldType
      )
  );

  const focusedSeriesKey = useDeferredValue(getAxisFocusedKey(AxisAssignment.SERIES));
  const setFocusedSeriesKey = useCallback(
    (focusedKey: any) => setAxisFocusedKey(AxisAssignment.SERIES, focusedKey),
    [setAxisFocusedKey]
  );

  const placeholder = usePlaceholder({
    count: countAdId || selectedRows?.length || 8,
    breakdown: loadedBreakdown,
    yAxisColumns
  });

  const normalizedLoadedData = useMemo(() => normalizeData(loadedData || []), [loadedData]);
  const normalizedLoadingData = useMemo(
    () => normalizeData(placeholder.data || []),
    [placeholder.data]
  );

  const keys = (showPlaceholder ? placeholder.keys : loadedKeys) as string[];
  const data: Data[] = showPlaceholder ? normalizedLoadingData : normalizedLoadedData;

  // console.log({
  //   showPlaceholder,
  //   selectedRows,
  //   keys,
  //   xKey,
  //   yKey
  // });

  const tickWidth = breakdownAxisOrientation === 'vertical' ? 50 : 70;
  const sidebarWidth = breakdownAxisOrientation === 'vertical' ? 158 : 0;

  const margin = {
    top: 54,
    bottom: 30,
    left: 45,
    right: sidebarWidth
  };

  const bodyWidth = width - margin.left - margin.right + hoveredCircleWidth;

  const seriesAxisWidth = Math.max(
    Math.max(keys.length * tickWidth + margin.right, bodyWidth),
    keys.length * 100 + (keys.length - 1) * 24
  );

  const dynamicWidth = breakdownAxisOrientation === 'vertical' ? bodyWidth : seriesAxisWidth;

  const footerHeight = breakdownAxisOrientation === 'vertical' ? 0 : includeThumbnail ? 102 : 65;
  const dynamicHeight = height - footerHeight;

  const xMax = dynamicWidth;
  const yMax = dynamicHeight - margin.top - margin.bottom + hoveredCircleWidth;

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
        range: [hoveredCircleWidth, xMax - hoveredCircleWidth]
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
        yMin: hoveredCircleWidth,
        yMax: yMax - hoveredCircleWidth,
        leftAxisKeys: leftAxisSettings.keys,
        leftAxisScaleType: leftAxisSettings.scale
      }),
    [stacked, xKey, yKey, data, yMax, leftAxisSettings.keys, leftAxisSettings.scale]
  );

  const firstMeasurementLabel = measurementOptions?.find((it) => it.value === yKey)?.label || '';

  // let normalizedHeight;
  // let normalizedWidth;
  //
  // if (width > height) {
  //   normalizedHeight = height + hoveredCircleWidth;
  //   normalizedWidth = normalizedHeight * (width / height);
  // } else {
  //   normalizedWidth = width + hoveredCircleWidth;
  //   normalizedHeight = normalizedWidth * (height / width);
  // }
  //
  // const wDiff = normalizedWidth - width;
  // const hDiff = normalizedHeight - height;

  return (
    <div className={'flex w-full h-full overflow-hidden'}>
      {yKey ? (
        <ChartYAxis
          top={margin.top}
          left={margin.left}
          width={margin.left}
          height={height}
          scale={yScale}
          axisKeys={[yKey]}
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
          marginTop: `${margin.top}px`,
          marginLeft: `-${hoveredCircleWidth}px`,
          marginRight: `-${hoveredCircleWidth}px`
        }}
      >
        <div
          className={'relative z-30'}
          style={
            {
              // marginBottom: `${0 - hoveredCircleWidth}px`
              // width: `${dynamicWidth}px`,
              // height: `${dynamicHeight - margin.bottom - margin.top}px`
            }
          }
        >
          <ChartAxisGuidelines
            left={0}
            top={0}
            width={dynamicWidth}
            height={dynamicHeight - margin.bottom - margin.top}
            yLeftScale={leftAxisSettings.guidelines && yScale}
            xBottomScale={bottomAxisSettings.guidelines && xScale}
            xBottomNumTicks={xDomain}
            // offsetX={wDiff / 2}
            // offsetY={hDiff / 2}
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
            offsetX={0}
            offsetY={0}
            colorScale={colorScale}
            firstMeasurementLabel={firstMeasurementLabel}
            showPlaceholder={showPlaceholder}
            disableToolTip={disableToolTip}
            timeBucket={timeBucket}
            adsAccount={adsAccount}
            includeThumbnail={includeThumbnail}
            openData={openData}
          />
        </div>

        <LineChartXBottomAxis
          top={0}
          left={0}
          width={dynamicWidth}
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
            adsAccount={adsAccount}
            includeThumbnail={includeThumbnail}
            openMedia={openMedia}
            openData={openData}
          />
        ) : null}
      </div>

      {breakdownAxisOrientation === 'vertical' ? (
        <LineChartSeriesVerticalAxis
          data={data}
          keys={keys}
          margin={margin}
          top={margin.top}
          left={0}
          width={margin.right}
          height={dynamicHeight - margin.bottom}
          showPlaceholder={showPlaceholder}
          colorScale={colorScale}
          focusedKey={focusedSeriesKey}
          setFocusedKey={setFocusedSeriesKey}
          breakdown={loadedBreakdown}
          adsAccount={adsAccount}
          includeThumbnail={includeThumbnail}
          openMedia={openMedia}
          openData={openData}
        />
      ) : null}
    </div>
  );
};
