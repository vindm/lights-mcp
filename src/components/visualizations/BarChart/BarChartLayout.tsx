import { scaleBand, scaleLinear, scaleLog } from '@visx/scale';
import { ScaleLinear, ScaleLogarithmic } from 'd3-scale';
import React, { useCallback, useMemo } from 'react';
import { classNames, useWhyDidYouUpdate } from '#/packages/ui';
import { BarChartBody } from '#/src/components/visualizations/BarChart/BarChartBody';
import { BarChartSeriesAxisBottom } from '#/src/components/visualizations/BarChart/BarChartSeriesAxisBottom';
import { useBarsTooltip } from '#/src/components/visualizations/BarChart/useBarsTooltip';
import { usePlaceholder } from '#/src/components/visualizations/BarChart/usePlaceholder';
import {
  calculateDynamicWidth,
  getKeyGroups,
  getKeysBySide
} from '#/src/components/visualizations/BarChart/utils';
import { ChartAxisGuidelines } from '#/src/components/visualizations/Chart/ChartAxisGuidelines';
import { ChartYAxis } from '#/src/components/visualizations/Chart/ChartYAxis';
import { createYScale } from '#/src/components/visualizations/Chart/scale/createYScale';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { hoveredCircleWidth } from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import { axisTickFormat } from '#/src/components/visualizations/LineChart/utils';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { useVisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { FieldRenderFormat } from '#/src/types/ModelField';
import { formatValueShort } from '#/src/utils/format/formatValueShort';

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
  const y1AxisSettings = settingsModel.modelValue[AxisAssignment.Y]?.[0];
  const y2AxisSettings = settingsModel.modelValue[AxisAssignment.Y]?.[1];

  const barKeyGroups = useMemo<string[][]>(
    () =>
      yAxesSettings?.[0]
        ? (getKeyGroups(yAxesSettings, keys, stacked) as string[][])
        : keys?.map((k) => [k]) || [],
    [stacked, yAxesSettings, keys]
  );

  const [leftAxisConfigs, rightAxisConfigs] = useMemo(
    () => getKeysBySide(yAxesSettings),
    [yAxesSettings]
  );

  const firstYLeftAxisKey = y1AxisSettings?.keys?.[0];
  const firstYRightAxisKey = y2AxisSettings?.keys?.[0];

  const focusedAxes = useVisualizationFocusedAxesState();

  const focusedSeriesAxisKey = focusedAxes.focusedSeriesAxisKey;
  const focusedXAxisKey = focusedAxes.focusedXAxisKey;

  const focusedLeftAxisKeyGroup =
    focusedXAxisKey && leftAxisConfigs.find((group) => group.keys?.includes(focusedXAxisKey));
  const focusedRightAxisKeyGroup =
    focusedXAxisKey && rightAxisConfigs.find((group) => group.keys?.includes(focusedXAxisKey));

  const includeThumbnail = initialIncludeThumbnail && Boolean(xAxisSettings?.thumbnails);

  const margin = {
    top: firstYLeftAxisKey || firstYRightAxisKey ? 54 : 42,
    bottom: 0,
    left: firstYLeftAxisKey ? 55 : 0,
    right: firstYRightAxisKey ? 55 : 0
  };

  const offset = 55;
  const xMax =
    calculateDynamicWidth(data?.length, barKeyGroups.length, width - margin.left - margin.right) +
    offset * 2;

  console.log({
    xMax,
    width
  });

  const xScale = useMemo(
    () =>
      scaleBand<string>({
        domain: (data || []).map((d) => (xKey && d[xKey]) || 'None'),
        paddingOuter: 0.2,
        range: [offset, xMax - offset]
      }),
    [data, xKey, xMax]
  );

  const xBandwidth = xScale.bandwidth();

  const textSize = 15;
  const spaceSize = 0;
  const scrollSize = 30;
  const thumbnailSize = Math.min(36, xBandwidth * 0.75);

  const isVertical = xBandwidth < 50 || !includeThumbnail;
  const hasScroll = xMax > width;

  console.log(xMax, width, thumbnailSize);

  margin.bottom =
    8 +
    (!isVertical && includeThumbnail ? thumbnailSize + 10 + spaceSize : 0) +
    (isVertical ? 85 : (textSize + spaceSize) * 2 + 8) +
    (hasScroll ? scrollSize : 0);

  const yMax = height - margin.top - margin.bottom;

  const xSeriesScale = useMemo(
    () =>
      scaleBand<string>({
        domain: barKeyGroups.map((group) => group[0]),
        paddingInner: 0,
        range: [xBandwidth / 12, xBandwidth - xBandwidth / 12]
      }),
    [barKeyGroups, xBandwidth]
  );

  const yScale = useMemo(
    () =>
      (keys || []).reduce<
        Record<
          string,
          ScaleLinear<string | number, number> | ScaleLogarithmic<string | number, number>
        >
      >(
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

  const xBottomNumTicks = useMemo(
    () =>
      data
        .map((v) => v[xKey])
        .slice(0, -1)
        .sort(),
    [data, xKey]
  );

  const setFocusedSeriesAxisKey = useCallback(
    (focusedKey: any) => {
      focusedAxes.setAxisFocusedKey(AxisAssignment.SERIES, focusedKey);
    },
    [focusedAxes.setAxisFocusedKey]
  );

  const setFocusedXAxisKey = useCallback(
    (focusedKey: any) => {
      focusedAxes.setAxisFocusedKey(AxisAssignment.X, focusedKey);
    },
    [focusedAxes.setAxisFocusedKey]
  );

  const percentage = true;

  return (
    <div
      className={'flex relative z-30 overflow-hidden'}
      style={{
        paddingLeft: `${margin.left}px`,
        paddingRight: `${margin.right}px`
      }}
    >
      {leftAxisConfigs.map((group, index) =>
        group?.keys?.[0] && yScale[group.keys[0]] ? (
          <ChartYAxis
            key={group.keys[0]}
            className={classNames(
              'absolute left-0 transition-opacity duration-300 delay-300 bg-white',
              (!focusedLeftAxisKeyGroup ? index === 0 : focusedLeftAxisKeyGroup === group)
                ? 'opacity-100'
                : 'opacity-0'
            )}
            top={margin.top}
            left={margin.left}
            width={margin.left}
            height={height - (isVertical ? margin.bottom : 0) + 10}
            type={0}
            axisKeys={group.keys}
            focusedXAxisKey={focusedXAxisKey}
            modelFieldsMap={modelFieldsMap}
            columnColorScale={colorScale}
            rowColorScale={xColorScale}
            settingsModel={settingsModel}
            percentage={percentage}
            scale={yScale[group.keys[0]]}
          />
        ) : null
      )}

      <div
        className={'overflow-x-auto overflow-y-hidden relative'}
        style={{
          marginLeft: `-${offset}px`,
          marginRight: `-${offset}px`
        }}
      >
        <ChartAxisGuidelines
          left={0}
          top={margin.top}
          width={xMax}
          focusedXAxisKey={focusedXAxisKey}
          height={height - margin.bottom}
          yLeftScaleOpacity={!focusedXAxisKey || focusedLeftAxisKeyGroup ? 1 : 0}
          yLeftScale={
            leftAxisConfigs[0]?.guidelines &&
            yScale[focusedLeftAxisKeyGroup?.keys[0] || firstYLeftAxisKey]
          }
          yRightScaleOpacity={!focusedXAxisKey || focusedRightAxisKeyGroup ? 1 : 0}
          yRightScale={
            rightAxisConfigs[0]?.guidelines &&
            yScale[focusedRightAxisKeyGroup?.keys[0] || firstYRightAxisKey]
          }
          xBottomScale={xAxisSettings?.guidelines && xScale}
          xBottomLeft={xBandwidth / 2}
          xBottomNumTicks={xBottomNumTicks}
        />

        <BarChartBody
          left={0}
          top={margin.top}
          width={xMax}
          percentage={percentage}
          height={height - margin.bottom}
          seriesAxisHeight={margin.bottom}
          adsAccountId={adsAccount?.id}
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

      {firstYRightAxisKey &&
        rightAxisConfigs.map((keyGroup, index) => {
          return keyGroup.keys?.[0] && yScale[keyGroup.keys?.[0]] ? (
            <ChartYAxis
              className={classNames(
                'absolute right-0 transition-opacity duration-500 delay-100 bg-white',
                (!focusedRightAxisKeyGroup ? index === 0 : focusedRightAxisKeyGroup === keyGroup)
                  ? 'opacity-100'
                  : 'opacity-0'
              )}
              type={1}
              key={keyGroup.keys[0]}
              top={margin.top}
              left={0}
              width={margin.right}
              height={height - (hasScroll ? scrollSize : 0)}
              axisKeys={keyGroup.keys}
              focusedXAxisKey={focusedXAxisKey}
              modelFieldsMap={modelFieldsMap}
              colorScale={colorScale}
              settingsModel={settingsModel}
              percentage={percentage}
              scale={yScale[keyGroup.keys[0]]}
            />
          ) : null;
        })}
    </div>
  );
};
