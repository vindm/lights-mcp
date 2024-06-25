import { scaleBand } from '@visx/scale';
import { ScaleLinear, ScaleLogarithmic } from 'd3-scale';
import React, { useContext, useMemo } from 'react';
import { BarChartBody } from '#/src/components/visualizations/BarChart/BarChartBody';
import { BarChartSeriesAxisBottom } from '#/src/components/visualizations/BarChart/BarChartSeriesAxisBottom';
import { usePlaceholder } from '#/src/components/visualizations/BarChart/usePlaceholder';
import {
  calculateDynamicWidth,
  getKeyGroups,
  getKeysBySide
} from '#/src/components/visualizations/BarChart/utils';
import { ChartAxisGuidelines } from '#/src/components/visualizations/Chart/ChartAxisGuidelines';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartYAxis } from '#/src/components/visualizations/Chart/ChartYAxis';
import { createYScale } from '#/src/components/visualizations/Chart/scale/createYScale';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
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
      focusedSeriesAxisKey?: string;
      setFocusedSeriesAxisKey(key?: string | null): void;
      focusedXAxisKey?: string;
      setFocusedXAxisKey(key?: string | null): void;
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
    openMedia,

    focusedSeriesAxisKey,
    setFocusedSeriesAxisKey,
    focusedXAxisKey,
    setFocusedXAxisKey
  } = props;

  const { modelFieldsMap } = useModelFields(adsAccount?.id);
  const xKey = (xAxisColumns?.[0] || loadedBreakdown) as Breakdown;

  const placeholder = usePlaceholder({
    count:
      selectedRows?.length ||
      Math.min(
        countAdId || Infinity,
        visualizationConfigs[ChartType.BAR]?.axes[AxisAssignment.Y].limit ?? Infinity
      ),
    breakdown: xKey,
    yAxisColumns
  });

  const data = (showPlaceholder ? placeholder.data : loadedData) as AdBreakdownResult['result'];
  const keys = showPlaceholder ? placeholder.keys : yAxisColumns;

  const yAxesSettings = settingsModel.modelValue[AxisAssignment.Y];

  const xAxisSettings = settingsModel.modelValue[AxisAssignment.X][0];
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

  const includeThumbnail = initialIncludeThumbnail && Boolean(xAxisSettings?.thumbnails);

  const margin = {
    top: firstYLeftAxisKey || firstYRightAxisKey ? 54 : 42,
    bottom: 0,
    left: firstYLeftAxisKey ? 45 : 0,
    right: firstYRightAxisKey ? 45 : 0
  };

  const xMax = calculateDynamicWidth(
    data?.length,
    barKeyGroups.length,
    width - margin.left - margin.right
  );

  margin.bottom =
    (includeThumbnail
      ? 96 -
        (loadedBreakdown && [Breakdown.AD_ID, Breakdown.CREATIVE_ID].includes(loadedBreakdown)
          ? 15
          : 0)
      : 48) + (xMax > width - margin.left - margin.right ? 20 : 0);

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
        domain: barKeyGroups.map((group) => group[0]),
        paddingInner: 0.2,
        range: [xBandwidth / 10, xBandwidth - xBandwidth / 10]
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

  return (
    <div className={'flex w-full overflow-hidden relative z-30'}>
      {leftAxisConfigs.slice(0, 1).map((keyGroup) => {
        return keyGroup.keys?.[0] && yScale[keyGroup.keys[0]] ? (
          <ChartYAxis
            key={keyGroup.keys[0]}
            top={margin.top}
            left={margin.left}
            width={margin.left}
            height={height}
            type={0}
            axisKeys={keyGroup.keys}
            focusedXAxisKey={focusedXAxisKey}
            modelFieldsMap={modelFieldsMap}
            colorScale={colorScale}
            settingsModel={settingsModel}
            scale={yScale[keyGroup.keys[0]]}
          />
        ) : null;
      })}

      <div className={'overflow-x-auto overflow-y-hidden relative'}>
        <ChartAxisGuidelines
          left={0}
          top={margin.top}
          width={xMax}
          focusedXAxisKey={focusedXAxisKey}
          height={height - margin.bottom}
          yLeftClassName={
            !focusedXAxisKey || leftAxisConfigs[0].keys?.includes(focusedXAxisKey)
              ? 'opacity-100'
              : 'opacity-0'
          }
          yLeftScale={
            firstYLeftAxisKey && leftAxisConfigs[0]?.guidelines && yScale[firstYLeftAxisKey]
          }
          yRightClassName={
            !focusedXAxisKey || rightAxisConfigs[0].keys?.includes(focusedXAxisKey)
              ? 'opacity-100'
              : 'opacity-0'
          }
          yRightScale={
            firstYRightAxisKey && rightAxisConfigs[0]?.guidelines && yScale[firstYRightAxisKey]
          }
          xBottomScale={xAxisSettings?.guidelines && xScale}
          xBottomLeft={xBandwidth / 2}
          xBottomNumTicks={xBottomNumTicks}
        />

        <BarChartBody
          key={'bar-chart-body'}
          left={0}
          top={margin.top}
          width={xMax}
          height={height - margin.bottom}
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
        />

        <BarChartSeriesAxisBottom
          data={data}
          width={xMax}
          height={margin.bottom}
          numTicks={data.length}
          xScale={xScale}
          xBandwidth={xBandwidth}
          xColorScale={xColorScale}
          breakdownField={loadedBreakdown ? modelFieldsMap?.get(loadedBreakdown) : undefined}
          includeThumbnail={includeThumbnail}
          showPlaceholder={showPlaceholder}
          focusedKey={focusedSeriesAxisKey}
          setFocusedKey={setFocusedSeriesAxisKey}
          openData={openData}
          openMedia={openMedia}
        />
      </div>

      {rightAxisConfigs.slice(0, 1).map((keyGroup) => {
        return keyGroup.keys?.[0] && yScale[keyGroup.keys?.[0]] ? (
          <ChartYAxis
            type={1}
            key={keyGroup.keys[0]}
            top={margin.top}
            left={0}
            width={margin.right}
            height={height}
            axisKeys={keyGroup.keys}
            focusedXAxisKey={focusedXAxisKey}
            modelFieldsMap={modelFieldsMap}
            colorScale={colorScale}
            settingsModel={settingsModel}
            scale={yScale[keyGroup.keys[0]]}
          />
        ) : null;
      })}
    </div>
  );
};
