import { TickFormatter } from '@visx/axis';
import { scaleBand } from '@visx/scale';
import React, { useCallback, useDeferredValue, useMemo } from 'react';
import { BarChartBody } from '#/src/components/visualizations/BarChart/BarChartBody';
import { BarChartSeriesAxisBottom } from '#/src/components/visualizations/BarChart/BarChartSeriesAxisBottom';
import { usePlaceholder } from '#/src/components/visualizations/BarChart/usePlaceholder';
import {
  calculateDynamicWidth,
  getFieldLabel
} from '#/src/components/visualizations/BarChart/utils';
import { ChartAxisGuidelines } from '#/src/components/visualizations/Chart/ChartAxisGuidelines';
import { ChartYAxis } from '#/src/components/visualizations/Chart/ChartYAxis';
import { createYScale } from '#/src/components/visualizations/Chart/scale/createYScale';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { VisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import { getVisualizationColumnKeyGroups } from '#/src/hooks/AdBreakdownModel/visualization/axisColumns';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { AdsAccount } from '#/src/types/AdsAccount';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';

export const BarChartLayout = (
  props: Omit<ChartProps, 'data'> &
    Pick<
      IVisualizationData,
      | 'data'
      | 'selectedRows'
      | 'loadedBreakdown'
      | 'showPlaceholder'
      | 'includeThumbnail'
      | 'xAxisColumns'
      | 'yAxisColumns'
    > &
    Pick<
      VisualizationFocusedAxesState,
      'getAxisFocusedKey' | 'setAxisFocusedKey' | 'disableToolTip'
    > & {
      stacked?: boolean;
      settingsModel: AdBreakdownChartSettingsModel;
      adsAccount: AdsAccount;
      colorScale: (key: string, index?: number) => string;
      xColorScale: (key: string, index?: number) => string;
    }
) => {
  const {
    data: loadedData,
    modelFieldsMap,
    settingsModel,
    showPlaceholder,
    stacked,
    adsAccount,
    width,
    height,
    countAdId,
    loadedBreakdown,
    includeThumbnail: initialIncludeThumbnail,
    xAxisColumns,
    yAxisColumns,
    selectedRows,
    colorScale,
    xColorScale,
    openData,
    openMedia,
    getAxisFocusedKey,
    setAxisFocusedKey,
    disableToolTip
  } = props;

  const xKey = (xAxisColumns?.[0] || loadedBreakdown) as Breakdown;

  const placeholder = usePlaceholder({
    count:
      selectedRows?.length ||
      Math.min(
        countAdId || Infinity,
        visualizationConfigs[ChartType.BAR].axes[AxisAssignment.Y].limit ?? Infinity
      ),
    breakdown: xKey,
    yAxisColumns
  });

  const data = (showPlaceholder ? placeholder.data : loadedData) as Record<string, any>[];
  const keys = showPlaceholder ? placeholder.keys : yAxisColumns;

  const leftAxisSettings = settingsModel.modelValue[AxisAssignment.Y][0];
  const rightAxisSettings = settingsModel.modelValue[AxisAssignment.Y][1];
  const bottomAxisSettings = settingsModel.modelValue[AxisAssignment.X][0];

  const keyGroups = useMemo<string[][]>(
    () =>
      getVisualizationColumnKeyGroups({
        keys,
        axis1Keys: leftAxisSettings.keys,
        axis2Keys: rightAxisSettings.keys,
        modelFieldsMap,
        stacked
      }),
    [keys, leftAxisSettings.keys, rightAxisSettings.keys, modelFieldsMap, stacked]
  );

  const firstYLeftAxisKey = leftAxisSettings.keys?.[0];
  const firstYRightAxisKey = rightAxisSettings.keys?.[0];

  const includeThumbnail = initialIncludeThumbnail && Boolean(bottomAxisSettings.thumbnails);

  const margin = {
    top: firstYLeftAxisKey || firstYRightAxisKey ? 54 : 42,
    bottom: includeThumbnail ? 94 : 65,
    left: firstYLeftAxisKey ? 45 : 0,
    right: firstYRightAxisKey ? 45 : 0
  };

  const xMax = calculateDynamicWidth(data?.length, keyGroups.length, width, margin);
  const yMax = height - margin.top - margin.bottom;

  const xScale = useMemo(
    () =>
      scaleBand<string>({
        domain: (data || []).map((d) => (xKey && d[xKey]) || 'None'),
        paddingOuter: 0.1,
        range: [0, xMax]
      }),
    [data, xKey, xMax]
  );

  const xBandwidth = xScale.bandwidth();

  const xSeriesScale = useMemo(
    () =>
      scaleBand<string>({
        domain: keyGroups.map((group) => group[0]),
        paddingInner: 0.2,
        range: [xBandwidth / 10, xBandwidth - xBandwidth / 10]
      }),
    [keyGroups, xBandwidth]
  );

  const numTicks = 6;

  const yScale = useMemo(
    () =>
      keys.reduce(
        (acc: any, k: string) => ({
          ...acc,
          [k]: createYScale({
            calcTotal: stacked,
            valueKey: k,
            seriesKey: k,
            data,
            yMax,
            numTicks,
            keyGroups,
            leftAxisKeys: leftAxisSettings.keys,
            leftAxisScaleType: leftAxisSettings.scale,
            rightAxisKeys: rightAxisSettings.keys,
            rightAxisScaleType: rightAxisSettings.scale
          })
        }),
        {}
      ),
    [
      keys,
      stacked,
      data,
      yMax,
      numTicks,
      keyGroups,
      leftAxisSettings.keys,
      leftAxisSettings.scale,
      rightAxisSettings.keys,
      rightAxisSettings.scale
    ]
  );

  const focusedSeriesAxisKey = useDeferredValue(getAxisFocusedKey(AxisAssignment.SERIES));
  const setFocusedSeriesAxisKey = useCallback(
    (focusedKey: any) => {
      setAxisFocusedKey(AxisAssignment.SERIES, focusedKey);
    },
    [setAxisFocusedKey]
  );

  const focusedXAxisKey = getAxisFocusedKey(AxisAssignment.X);
  const setFocusedXAxisKey = useCallback(
    (focusedKey: any) => {
      setAxisFocusedKey(AxisAssignment.X, focusedKey);
    },
    [setAxisFocusedKey]
  );

  console.log({
    xKey,
    focusedXAxisKey,
    focusedSeriesAxisKey
  });

  const focusedY = data.find((d) => d[xKey] === focusedSeriesAxisKey)?.[focusedXAxisKey];

  return (
    <div className={'flex w-full overflow-hidden relative z-30'}>
      {firstYLeftAxisKey && yScale[firstYLeftAxisKey] && (
        <ChartYAxis
          top={margin.top}
          left={margin.left}
          width={margin.left}
          height={height}
          type={0}
          focusedTick={focusedY}
          axisKeys={leftAxisSettings.keys}
          focusedXAxisKey={focusedXAxisKey}
          modelFieldsMap={modelFieldsMap}
          colorScale={colorScale}
          settingsModel={settingsModel}
          scale={yScale[firstYLeftAxisKey]}
          numTicks={numTicks}
          tickFormat={
            ((v) =>
              showPlaceholder
                ? ''
                : getFieldLabel(
                    firstYLeftAxisKey,
                    v,
                    modelFieldsMap,
                    adsAccount?.currency
                  )) as TickFormatter<unknown>
          }
        />
      )}

      <div className={'overflow-x-auto overflow-y-hidden relative'}>
        <ChartAxisGuidelines
          left={0}
          top={margin.top}
          width={xMax}
          focusedXAxisKey={focusedXAxisKey}
          height={height - margin.bottom}
          yLeftScale={
            firstYLeftAxisKey &&
            leftAxisSettings.guidelines &&
            (!focusedXAxisKey || leftAxisSettings.keys?.includes(focusedXAxisKey))
              ? yScale[firstYLeftAxisKey]
              : null
          }
          yRightScale={
            firstYRightAxisKey &&
            rightAxisSettings.guidelines &&
            (!focusedXAxisKey || rightAxisSettings.keys?.includes(focusedXAxisKey))
              ? yScale[firstYRightAxisKey]
              : null
          }
          xBottomScale={bottomAxisSettings.guidelines && xScale}
          xBottomLeft={xBandwidth / 2}
          xBottomNumTicks={data.map((v) => v[xKey]).sort()}
        />

        <BarChartBody
          key={'bar-chart-body'}
          left={0}
          top={margin.top}
          width={xMax}
          height={height - margin.bottom}
          data={data}
          keys={keys}
          keyGroups={keyGroups}
          xKey={xKey}
          yMax={yMax}
          seriesKey={loadedBreakdown}
          xBandwidth={xBandwidth}
          xScale={xScale}
          seriesScale={xSeriesScale}
          yScale={yScale}
          colorScale={colorScale}
          xColorScale={xColorScale}
          focusedSeriesAxisKey={focusedSeriesAxisKey}
          setFocusedSeriesAxisKey={setFocusedSeriesAxisKey}
          focusedXAxisKey={focusedXAxisKey}
          setFocusedXAxisKey={setFocusedXAxisKey}
          showPlaceholder={showPlaceholder}
          includeThumbnail={includeThumbnail}
          adsAccountId={adsAccount?.id}
          disableToolTip={disableToolTip}
          modelFieldsMap={modelFieldsMap}
          openData={openData}
        />

        <BarChartSeriesAxisBottom
          data={data}
          width={xMax}
          height={margin.bottom}
          numTicks={data.length}
          xScale={xScale}
          xBandwidth={xBandwidth}
          xColorScale={xColorScale}
          breakdown={loadedBreakdown}
          includeThumbnail={includeThumbnail}
          focusedKey={focusedSeriesAxisKey}
          setFocusedKey={setFocusedSeriesAxisKey}
          openData={openData}
          openMedia={openMedia}
        />
      </div>

      {firstYRightAxisKey && yScale[firstYRightAxisKey] && (
        <ChartYAxis
          top={margin.top}
          left={0}
          width={margin.right}
          height={height}
          type={1}
          axisKeys={rightAxisSettings.keys}
          focusedXAxisKey={focusedXAxisKey}
          modelFieldsMap={modelFieldsMap}
          colorScale={colorScale}
          settingsModel={settingsModel}
          scale={yScale[firstYRightAxisKey]}
          focusedTick={focusedY}
          numTicks={numTicks}
          tickFormat={
            ((v) =>
              showPlaceholder
                ? ''
                : getFieldLabel(
                    firstYRightAxisKey,
                    v,
                    modelFieldsMap,
                    adsAccount?.currency
                  )) as TickFormatter<unknown>
          }
        />
      )}
    </div>
  );
};
