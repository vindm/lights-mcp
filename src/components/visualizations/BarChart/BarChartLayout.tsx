import { scaleBand, scaleLinear } from '@visx/scale';
import React, { useMemo } from 'react';
import { BarChartContent } from '#/src/components/visualizations/BarChart/BarChartContent';
import {
  isBottomBarVertical,
  useBottomBarLayout,
  verticalTextSize,
  verticalTextWidth
} from '#/src/components/visualizations/BarChart/useBottomBarLayout';
import { usePlaceholder } from '#/src/components/visualizations/BarChart/usePlaceholder';
import {
  calculateDynamicWidth,
  getKeyGroups,
  getKeysBySide
} from '#/src/components/visualizations/BarChart/utils';
import { createYScale } from '#/src/components/visualizations/Chart/scale/createYScale';
import { AnyYScale, ChartProps } from '#/src/components/visualizations/Chart/types';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { Breakdown } from '#/src/types/Breakdown';

const Y_AXIS_WIDTH = 55;

const useXAxis = (props) => {
  const { xKey, data, barKeyGroups, width, withLeftYAxis, withRightYAxis, includeThumbnail } =
    props;

  const firstKey = data?.[0]?.[xKey];

  const marginLeft = withLeftYAxis ? Y_AXIS_WIDTH : 0;
  const marginRight = withRightYAxis ? Y_AXIS_WIDTH : 0;

  const bodyWidth = width - marginLeft - marginRight;
  const offset = useMemo(
    () => ({
      left: withLeftYAxis ? Y_AXIS_WIDTH : 0,
      right: withRightYAxis ? Y_AXIS_WIDTH : 0
    }),
    [withLeftYAxis, withRightYAxis]
  );
  const paddingScale = useMemo(
    () =>
      scaleLinear({
        clamp: true,
        domain: [1, 20],
        range: [(2 * width) / 4000, 0.1]
      }),
    [width]
  );

  const xMax = calculateDynamicWidth(data?.length, barKeyGroups.length, bodyWidth);

  const xScale = useMemo(
    () =>
      scaleBand<string>({
        domain: (data || []).map((d) => (xKey && d[xKey]) || 'None'),
        paddingOuter: paddingScale(data.length * barKeyGroups.length),
        range: [0, xMax]
      }),
    [data, xKey, xMax, barKeyGroups.length, paddingScale]
  );

  const xBandwidth = xScale.bandwidth();
  const isVertical = isBottomBarVertical(xBandwidth) || (!includeThumbnail && xBandwidth < 117);

  const finalXScale = useMemo(() => {
    if (!isVertical) {
      return xScale;
    }

    const xMin = Math.max(0, verticalTextWidth - xScale(firstKey) - xBandwidth / 2 - marginLeft);
    const xMax = calculateDynamicWidth(
      data?.length,
      barKeyGroups.length,
      width - Math.max(marginLeft, xMin) - marginRight
    );

    console.log('calllc', {
      xKey,
      key: data?.[0]?.[xKey],
      xMin,
      xMax,
      xBandwidth,
      finalMArginLeft: Math.max(marginLeft, xMin),
      sc: xScale(data?.[0]?.[xKey]),
      base: xBandwidth * data.length,
      extra: marginLeft
    });

    const newXScale = xScale.copy();

    newXScale.range([xMin, xMax]);

    return newXScale;
  }, [isVertical, xScale, firstKey, data, barKeyGroups.length, marginLeft, marginRight, width]);

  const [finalXMin, finalXMax] = finalXScale.range();
  const finalXBandwidth = finalXScale.bandwidth();
  const xMaxWithOffset = finalXMax + offset.left + offset.right;
  const hasScroll = finalXMax > bodyWidth;

  return {
    xMax: xMaxWithOffset,
    xBandwidth: finalXBandwidth,
    hasScroll,
    offset,
    margin: { left: marginLeft, right: marginRight },
    xScale: finalXScale,
    isVertical
  };
};

export const BarChartLayout = React.memo(
  (
    props: Omit<ChartProps, 'data' | 'selectedColumns' | 'setSelectedColumns'> &
      Pick<
        IVisualizationData,
        | 'data'
        | 'selectedRows'
        | 'selectedColumns'
        | 'loadedBreakdown'
        | 'showPlaceholder'
        | 'includeThumbnail'
        | 'xAxisColumns'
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
      width,
      height,
      countAdId,
      loadedBreakdown,
      includeThumbnail: initialIncludeThumbnail,
      xAxisColumns,
      selectedColumns,
      selectedRows,
      colorScale,
      xColorScale,
      openData,
      openMedia
    } = props;

    const xKey = (xAxisColumns?.[0] || loadedBreakdown) as Breakdown;

    const placeholder = usePlaceholder({
      count:
        selectedRows?.length ||
        Math.min(
          countAdId || Infinity,
          settingsModel.config?.axes[AxisAssignment.Y].max ?? Infinity
        ),
      breakdown: xKey,
      yAxisColumns: selectedColumns
    });

    const data = (showPlaceholder ? placeholder.data : loadedData) as AdBreakdownResult['result'];
    const keys = showPlaceholder ? placeholder.keys : selectedColumns;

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

    const {
      xMax,
      hasScroll,
      xBandwidth,
      offset,
      margin: xAxisMargin,
      xScale,
      isVertical
    } = useXAxis({
      xKey,
      data,
      barKeyGroups,
      width,
      withLeftYAxis,
      withRightYAxis,
      includeThumbnail
    });

    const { barSize, scrollBarSize } = useBottomBarLayout({
      xBandwidth,
      isVertical,
      hasImage: includeThumbnail,
      hasTitle: true,
      hasSubTitle:
        loadedBreakdown !== null &&
        ![Breakdown.AD_ID, Breakdown.CREATIVE_ID].includes(loadedBreakdown),
      hasScroll
    });

    const margin = useMemo(
      () => ({
        top: withLeftYAxis || withRightYAxis ? 54 : 42,
        left: xAxisMargin.left,
        right: xAxisMargin.right,
        bottom: barSize
      }),
      [withLeftYAxis, withRightYAxis, xAxisMargin, xAxisMargin, barSize]
    );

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
          .slice(1)
          .sort(),
      [data, xKey, withLeftYAxis]
    );

    const yMax = height - margin.top - margin.bottom;

    const yScale = useMemo<Record<string, AnyYScale>>(
      () =>
        (keys || []).reduce<Record<string, AnyYScale>>((acc, k: string) => {
          const group = Object.values(yAxesSettings || {}).find((axisConfig) =>
            axisConfig?.keys?.includes(k)
          );
          const type = yAxesSettings[0].scale;
          const keys = group?.keys || [k];

          const scale = createYScale({
            type,
            keys,
            data,
            yMax,
            seriesKey: k,
            calcTotal: stacked
          });

          return {
            ...acc,
            [k]: scale
          };
        }, {}),
      [keys, stacked, data, yMax, yAxesSettings]
    );

    return (
      <BarChartContent
        id={id}
        settingsModel={settingsModel}
        showPlaceholder={showPlaceholder}
        width={width}
        height={height}
        stacked={stacked}
        loadedBreakdown={loadedBreakdown}
        includeThumbnail={includeThumbnail}
        barKeyGroups={barKeyGroups}
        xBandwidth={xBandwidth}
        xAxisOrientation={isVertical ? 'vertical' : 'horizontal'}
        xMax={xMax}
        yMax={yMax}
        xScale={xScale}
        yScale={yScale}
        offset={offset}
        margin={margin}
        xKey={xKey}
        data={data}
        keys={keys}
        xSeriesScale={xSeriesScale}
        xBottomNumTicks={xBottomNumTicks}
        scrollBarSize={scrollBarSize}
        colorScale={colorScale}
        xColorScale={xColorScale}
        openData={openData}
        openMedia={openMedia}
      />
    );
  }
);
