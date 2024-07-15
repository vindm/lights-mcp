import { scaleBand, scaleLinear } from '@visx/scale';
import { AnimatePresence } from 'framer-motion';
import React, { useCallback, useMemo } from 'react';
import { BarChartBody } from '#/src/components/visualizations/BarChart/BarChartBody';
import { calcBottomBarLayout } from '#/src/components/visualizations/BarChart/BarChartSeriesAxisBottom';
import { usePlaceholder } from '#/src/components/visualizations/BarChart/usePlaceholder';
import {
  calculateDynamicWidth,
  getKeyGroups,
  getKeysBySide
} from '#/src/components/visualizations/BarChart/utils';
import { ChartAxisGuidelines } from '#/src/components/visualizations/Chart/ChartAxisGuidelines';
import { ChartYAxis } from '#/src/components/visualizations/Chart/ChartYAxis';
import { createYScale } from '#/src/components/visualizations/Chart/scale/createYScale';
import { AnyYScale, ChartProps } from '#/src/components/visualizations/Chart/types';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { useVisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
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
      | 'adsAccount'
      | 'settingsModel'
    > & {
      stacked?: boolean;
      colorScale: (key: string, index?: number) => string;
      xColorScale: (key: string, index?: number) => string;
    }
) => {
  const {
    id,
    data: loadedData,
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
    openMedia
  } = props;

  const { modelFieldsMap } = useModelFields(adsAccount?.id);

  const xKey = (xAxisColumns?.[0] || loadedBreakdown) as Breakdown;

  const placeholder = usePlaceholder({
    count:
      selectedRows?.length ||
      Math.min(
        countAdId || Infinity,
        visualizationConfigs[ChartType.BAR]?.axes[AxisAssignment.Y].max ?? Infinity
      ),
    breakdown: xKey,
    yAxisColumns
  });

  const data = (showPlaceholder ? placeholder.data : loadedData) as AdBreakdownResult['result'];
  const keys = showPlaceholder ? placeholder.keys : yAxisColumns;

  const yAxesSettings = settingsModel.modelValue[AxisAssignment.Y];
  const xAxisSettings = settingsModel.modelValue[AxisAssignment.X]?.[0];

  const includeThumbnail = initialIncludeThumbnail && Boolean(xAxisSettings?.thumbnails);

  const barKeyGroups = useMemo<string[][]>(
    () =>
      yAxesSettings?.[0]
        ? (getKeyGroups(yAxesSettings, keys || [], stacked) as string[][])
        : keys?.map((k) => [k]) || [],
    [stacked, yAxesSettings, keys]
  );

  const [leftAxisConfigs, rightAxisConfigs] = useMemo(
    () => getKeysBySide(yAxesSettings),
    [yAxesSettings]
  );

  const withLeftYAxis = Boolean(leftAxisConfigs[0]?.keys?.length);
  const withRightYAxis = Boolean(rightAxisConfigs[0]?.keys?.length);

  const focusedAxes = useVisualizationFocusedAxesState();

  const focusedSeriesAxisKey = focusedAxes.focusedSeriesAxisKey;
  const focusedXAxisKey = focusedAxes.focusedXAxisKey;

  const focusedLeftAxisKeyGroup =
    focusedXAxisKey && leftAxisConfigs.find((group) => group.keys?.includes(focusedXAxisKey));
  const focusedRightAxisKeyGroup =
    focusedXAxisKey && rightAxisConfigs.find((group) => group.keys?.includes(focusedXAxisKey));

  const leftAxisKeyGroup = focusedLeftAxisKeyGroup || leftAxisConfigs[0];
  const rightAxisKeyGroup = focusedRightAxisKeyGroup || rightAxisConfigs[0];

  const offset = {
    left: withLeftYAxis ? 55 : 0,
    right: withRightYAxis ? 55 : 0
  };

  const margin = {
    top: withLeftYAxis || withRightYAxis ? 54 : 42,
    bottom: 0,
    left: withLeftYAxis ? 55 : 0,
    right: withRightYAxis ? 55 : 0
  };

  const xMax = calculateDynamicWidth(
    data?.length,
    barKeyGroups.length,
    width - margin.left - margin.right
  );

  const xMaxWithOffset =
    xMax + (withLeftYAxis ? offset.left : 0) + (withRightYAxis ? offset.right : 0);

  const paddingScale = scaleLinear({
    clamp: true,
    domain: [1, 20],
    range: [2 / (4000 / width), 0.1]
  });

  const xScale = useMemo(
    () =>
      scaleBand<string>({
        domain: (data || []).map((d) => (xKey && d[xKey]) || 'None'),
        paddingOuter: paddingScale(data.length * barKeyGroups.length),
        range: [
          withLeftYAxis ? offset.left : 0,
          xMaxWithOffset - (withRightYAxis ? offset.right : 0)
        ]
      }),
    [data, xKey, xMaxWithOffset, withLeftYAxis, withRightYAxis]
  );

  const xBandwidth = xScale.bandwidth();
  const isVertical = xBandwidth < 50 || !includeThumbnail;
  const hasScroll = xMax > width - margin.left - margin.right;

  const { barSize, scrollBarSize } = calcBottomBarLayout({
    xBandwidth,
    isVertical,
    hasImage: includeThumbnail,
    hasTitle: true,
    hasSubTitle:
      loadedBreakdown !== null &&
      ![Breakdown.AD_ID, Breakdown.CREATIVE_ID].includes(loadedBreakdown),
    hasScroll
  });

  margin.bottom = barSize;

  const xSeriesScale = useMemo(
    () =>
      scaleBand<string>({
        domain: barKeyGroups.map((group) => group[0]),
        paddingInner: 0,
        range: [xBandwidth / 10, xBandwidth - xBandwidth / 10]
      }),
    [barKeyGroups, xBandwidth]
  );

  const xBottomNumTicks = useMemo<string[]>(
    () =>
      data
        .map((v) => v[xKey])
        .slice(0, -1)
        .sort(),
    [data, xKey]
  );

  const yMax = height - margin.top - margin.bottom;

  const yScale = useMemo<Record<string, AnyYScale>>(
    () =>
      (keys || []).reduce<Record<string, AnyYScale>>(
        (acc, k: string) => ({
          ...acc,
          [k]: createYScale({
            calcTotal: stacked,
            valueKey: k,
            seriesKey: k,
            data,
            yMax,
            axisConfigs: yAxesSettings
          })
        }),
        {}
      ),
    [keys, stacked, data, yMax, yAxesSettings]
  );

  const setFocusedSeriesAxisKey = useCallback(
    (focusedKey: string) => {
      focusedAxes.setAxisFocusedKey(AxisAssignment.SERIES, focusedKey);
    },
    [focusedAxes.setAxisFocusedKey]
  );

  const setFocusedXAxisKey = useCallback(
    (focusedKey: string) => {
      focusedAxes.setAxisFocusedKey(AxisAssignment.X, focusedKey);
    },
    [focusedAxes.setAxisFocusedKey]
  );

  return (
    <div
      className={'flex relative z-30 overflow-hidden'}
      style={{
        paddingLeft: `${margin.left}px`,
        paddingRight: `${margin.right}px`
      }}
    >
      <AnimatePresence>
        {leftAxisConfigs[0]?.keys?.[0] && leftAxisKeyGroup && yScale[leftAxisKeyGroup.keys?.[0]] ? (
          <ChartYAxis
            className={'absolute left-0 bg-white'}
            top={margin.top}
            left={margin.left}
            width={margin.left}
            height={height - (isVertical ? margin.bottom : 0) + 10}
            parentWidth={width}
            type={0}
            axisKeys={leftAxisKeyGroup.keys}
            focusedXAxisKey={focusedXAxisKey}
            modelFieldsMap={modelFieldsMap}
            columnColorScale={colorScale}
            rowColorScale={xColorScale}
            settingsModel={settingsModel}
            percentage={leftAxisKeyGroup.relative}
            scale={yScale[leftAxisKeyGroup.keys[0]]}
          />
        ) : null}
      </AnimatePresence>
      <div
        className={'overflow-x-auto overflow-y-hidden relative'}
        style={{
          marginLeft: `-${offset.left}px`,
          marginRight: `-${offset.right}px`
        }}
      >
        <ChartAxisGuidelines
          left={0}
          top={margin.top}
          width={xMaxWithOffset}
          height={height - margin.bottom}
          yLeftScaleOpacity={!focusedXAxisKey || focusedLeftAxisKeyGroup ? 1 : 0}
          yLeftScale={
            leftAxisConfigs[0]?.guidelines
              ? yScale[focusedLeftAxisKeyGroup?.keys[0] || leftAxisKeyGroup?.keys?.[0]]
              : undefined
          }
          yRightScaleOpacity={!focusedXAxisKey || focusedRightAxisKeyGroup ? 1 : 0}
          yRightScale={
            rightAxisConfigs[0]?.guidelines
              ? yScale[focusedRightAxisKeyGroup?.keys[0] || rightAxisKeyGroup?.keys?.[0]]
              : undefined
          }
          xBottomScale={xAxisSettings?.guidelines ? xScale : undefined}
          xBottomLeft={xBandwidth / 2}
          xBottomNumTicks={xBottomNumTicks}
        />

        <BarChartBody
          id={id}
          left={0}
          top={margin.top}
          width={xMaxWithOffset}
          height={height - margin.bottom}
          seriesAxisHeight={margin.bottom}
          yAxesSettings={yAxesSettings}
          data={data}
          keys={keys as string[]}
          keyGroups={barKeyGroups}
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
          openData={openData}
          openMedia={openMedia}
        />
      </div>
      <AnimatePresence>
        {rightAxisConfigs[0]?.keys?.[0] &&
        rightAxisKeyGroup &&
        yScale[rightAxisKeyGroup.keys?.[0]] ? (
          <ChartYAxis
            key={`ChartYAxis-${1}-${rightAxisKeyGroup.keys[0]}`}
            className={'absolute right-0 bg-white'}
            type={1}
            top={margin.top}
            left={0}
            width={margin.right}
            height={height - scrollBarSize}
            parentWidth={width}
            axisKeys={rightAxisKeyGroup.keys}
            focusedXAxisKey={focusedXAxisKey}
            modelFieldsMap={modelFieldsMap}
            columnColorScale={colorScale}
            rowColorScale={xColorScale}
            settingsModel={settingsModel}
            percentage={leftAxisKeyGroup.relative} // use left scale's relativity
            scale={yScale[rightAxisKeyGroup.keys[0]]}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
};
