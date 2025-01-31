import { scaleBand } from '@visx/scale';
import React, { useContext, useMemo } from 'react';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { BarChartContent } from '#/src/components/visualizations/BarChart/BarChartContent';
import { useBottomBarLayout } from '#/src/components/visualizations/BarChart/useBottomBarLayout';
import { usePlaceholder } from '#/src/components/visualizations/BarChart/usePlaceholder';
import { getKeyGroups, getKeysBySide } from '#/src/components/visualizations/BarChart/utils';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { createYScale } from '#/src/components/visualizations/Chart/scale/createYScale';
import { useXAxis } from '#/src/components/visualizations/Chart/scale/useXAxis';
import { AnyYScale, ChartProps } from '#/src/components/visualizations/Chart/types';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData/useVisualizationData';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

export const BarChartLayout = React.memo(
  (
    props: Omit<ChartProps, 'id' | 'data' | 'selectedColumns' | 'setSelectedColumns'> &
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
      openMedia,
      onExclude
    } = props;

    const { disableScales, compareDateRange } = useContext(ChartContext);

    const xKey = (xAxisColumns?.[0] || loadedBreakdown) as Breakdown;

    const placeholder = usePlaceholder({
      count: Math.min(
        selectedRows?.length ||
          Math.min(
            countAdId || Infinity,
            settingsModel.config?.axes[AxisAssignment.Y].max || Infinity
          ),
        10
      ),
      breakdown: xKey,
      yAxisColumns: selectedColumns
    });

    const data = (showPlaceholder ? placeholder.data : loadedData) as AdBreakdownResult['result'];
    const keys = showPlaceholder
      ? placeholder.keys
      : selectedColumns?.map((c) => [c, `${c}-prev`]).flat();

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

    const withCompare = Boolean(compareDateRange);
    const dataWithCompare = useMemo(
      () =>
        withCompare
          ? data.map((d) =>
              d.previousPeriod
                ? {
                    ...d,
                    ...Object.keys(d.previousPeriod).reduce(
                      (acc, g) => ({ ...acc, [`${g}-prev`]: d.previousPeriod?.[g] || null }),
                      {}
                    )
                  }
                : d
            )
          : data,
      [data, withCompare]
    );
    const barKeyGroupsWithCompare = useMemo(
      () =>
        withCompare ? barKeyGroups.map((g) => [g, g.map((i) => `${i}-prev`)]).flat() : barKeyGroups,
      [withCompare, barKeyGroups]
    );

    const [leftAxisConfigs, rightAxisConfigs] = useMemo(
      () => getKeysBySide(yAxesSettings),
      [yAxesSettings]
    );

    const withLeftYAxis = Boolean(!disableScales && leftAxisConfigs[0]?.keys?.length);
    const withRightYAxis = Boolean(!disableScales && rightAxisConfigs[0]?.keys?.length);

    const {
      xMax,
      xBandwidth,
      offset: xAxisOffset,
      margin: xAxisMargin,
      xScale,
      isVertical
    } = useXAxis({
      xKey,
      data: dataWithCompare,
      count: barKeyGroupsWithCompare.length,
      width,
      withLeftYAxis,
      withRightYAxis,
      includeThumbnail,
      withoutOuterPadding: Boolean(disableScales)
    });

    const { barSize } = useBottomBarLayout({
      xBandwidth,
      isVertical,
      hasImage: showPlaceholder || includeThumbnail,
      hasTitle: true,
      hasSubTitle:
        showPlaceholder ||
        (loadedBreakdown !== null &&
          ![Breakdown.AD_ID, Breakdown.CREATIVE_ID].includes(loadedBreakdown))
    });

    const margin = useMemo(
      () => ({
        ...xAxisMargin,
        top: disableScales ? 16 : 46,
        bottom: disableScales ? 0 : barSize
      }),
      [xAxisMargin, barSize]
    );

    const offset = useMemo(
      () => ({
        ...xAxisOffset,
        top: 40,
        bottom: 0
      }),
      [xAxisOffset]
    );

    const xSeriesScale = useMemo(
      () =>
        scaleBand<string>({
          domain: barKeyGroupsWithCompare.map((group) => group[0]),
          paddingInner: 0,
          range: [xBandwidth / 10, xBandwidth - xBandwidth / 10]
        }),
      [barKeyGroupsWithCompare, xBandwidth]
    );

    const xBottomNumTicks = useMemo<string[]>(
      () =>
        data
          .map((v) => v[xKey])
          .slice(1)
          .sort(),
      [data, xKey, withLeftYAxis]
    );

    const yMin = offset.top;
    const yMax = height - margin.top - margin.bottom + offset.top + offset.bottom;

    const yScale = useMemo<Record<string, AnyYScale>>(
      () =>
        barKeyGroups
          .map((g) => g[0])
          .reduce<Record<string, AnyYScale>>((acc, k: string) => {
            const group = Object.values(yAxesSettings || {}).find((axisConfig) =>
              axisConfig?.keys?.includes(k)
            );
            const type = yAxesSettings[0]?.scale;
            const keys = (group?.keys || [k]).map((key) => [key, `${key}-prev`]).flat();

            const scale = createYScale({
              type,
              keys,
              data: dataWithCompare,
              yMax,
              yMin,
              seriesKey: k,
              calcTotal: stacked
            });

            return {
              ...acc,
              [k]: scale,
              [`${k}-prev`]: scale
            };
          }, {}),
      [barKeyGroupsWithCompare, dataWithCompare, yMin, yMax, stacked, yAxesSettings]
    );

    return (
      <BarChartContent
        settingsModel={settingsModel}
        showPlaceholder={showPlaceholder}
        width={width}
        height={height}
        stacked={stacked}
        loadedBreakdown={loadedBreakdown}
        includeThumbnail={includeThumbnail}
        barKeyGroups={barKeyGroupsWithCompare}
        xBandwidth={xBandwidth}
        xAxisOrientation={isVertical ? 'vertical' : 'horizontal'}
        xMax={xMax}
        yMax={yMax}
        xScale={xScale}
        yScale={yScale}
        offset={offset}
        margin={margin}
        xKey={xKey}
        data={dataWithCompare}
        keys={keys}
        xSeriesScale={xSeriesScale}
        xBottomNumTicks={xBottomNumTicks}
        colorScale={colorScale}
        xColorScale={xColorScale}
        openData={openData}
        openMedia={openMedia}
        onExclude={onExclude}
      />
    );
  }
);
