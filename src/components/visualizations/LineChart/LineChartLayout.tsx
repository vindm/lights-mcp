import { scaleTime } from '@visx/scale';
import React, { useContext, useMemo } from 'react';
import { getKeyGroups } from '#/src/components/visualizations/BarChart/utils';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { createYScale } from '#/src/components/visualizations/Chart/scale/createYScale';
import { useAxisScale } from '#/src/components/visualizations/Chart/scale/useAxisScale';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { LineChartContent } from '#/src/components/visualizations/LineChart/LineChartContent';
import { buildAreaStackedSeries } from '#/src/components/visualizations/LineChart/series/buildAreaStackedSeries';
import { buildLineSeries } from '#/src/components/visualizations/LineChart/series/buildLineSeries';
import { Data } from '#/src/components/visualizations/LineChart/types';
import { hoveredCircleWidth } from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import { usePlaceholder } from '#/src/components/visualizations/LineChart/usePlaceholder';
import { normalizeData } from '#/src/components/visualizations/LineChart/utils';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { ColorScale } from '#/src/components/visualizations/utils';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AxisAssignment, TimeBucket } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ModelField, ModelFieldType } from '#/src/types/ModelField';

export const LineChartLayout = React.memo(
  (
    props: Omit<ChartProps, 'data' | 'setSelectedColumns' | 'selectedColumns'> &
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
        | 'settingsModel'
      > & {
        stacked?: boolean;
        timeBucket?: TimeBucket;
        colorScale: ColorScale;
        xColorScale: ColorScale;
      }
  ) => {
    const {
      id,
      data: loadedData,
      keys: loadedKeys,
      settingsModel,
      stacked,
      width,
      height,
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
      selectedColumns,
      colorScale,
      xColorScale,
      timeBucket
    } = props;

    const { adsAccountId } = useContext(ChartContext);
    const { modelFieldsMap } = useModelFields(adsAccountId);

    const yAxesSettings = settingsModel.modelValue[AxisAssignment.Y];

    const leftAxisSettings = yAxesSettings?.[0] || {};
    const bottomAxisSettings = settingsModel.modelValue[AxisAssignment.X]?.[0] || {};
    const seriesAxisSettings = settingsModel.modelValue[AxisAssignment.SERIES]?.[0] || {};

    const { breakdownAxisOrientation = width < 640 ? 'horizontal' : 'vertical' } =
      seriesAxisSettings;

    const xKey = xAxisColumns?.[0];
    const yKey = selectedColumns?.[0];
    const seriesKey = seriesAxisColumns?.find(
      (key) =>
        !modelFieldsMap ||
        (modelFieldsMap.has(key) &&
          [ModelFieldType.DIMENSION, ModelFieldType.CUSTOM_DIMENSION].includes(
            (modelFieldsMap.get(key) as ModelField).fieldType
          ))
    );

    const placeholder = usePlaceholder({
      count: countAdId || selectedRows?.length || 8,
      breakdown: loadedBreakdown as Breakdown,
      yAxisColumns: leftAxisSettings?.keys || yAxisColumns
    });

    const normalizedLoadedData = useMemo(() => normalizeData(loadedData || [], yKey), [loadedData]);
    const normalizedLoadingData = useMemo(
      () => normalizeData(placeholder.data || [], yKey),
      [placeholder.data]
    );

    const keys = (showPlaceholder ? placeholder.keys : loadedKeys) as string[];
    const data: Data[] = showPlaceholder ? normalizedLoadingData : normalizedLoadedData;

    const tickWidth = breakdownAxisOrientation === 'vertical' ? 50 : 70;
    const sidebarWidth = breakdownAxisOrientation === 'vertical' ? Math.max(width / 6, 180) : 0;

    const margin = useMemo(
      () => ({
        top: 54,
        bottom: 30,
        left: 45,
        right: sidebarWidth
      }),
      [sidebarWidth]
    );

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
        Array.from(new Set((data || []).map((d) => d[xKey as string] as number))).sort(
          (a, b) => Number(a) - Number(b)
        ),
      [data, xKey]
    );

    const xScale = useMemo(
      () =>
        scaleTime<number>({
          domain: [xDomain[0], xDomain[xDomain.length - 1]],
          range: [hoveredCircleWidth / 2, xMax - hoveredCircleWidth / 2]
        }),
      [xDomain, xMax]
    );

    const yScaleBySeries = useMemo<Record<number, any>>(() => {
      return xDomain.reduce<Record<string, number>>((acc, series) => {
        const scale = createYScale({
          calcTotal: stacked,
          seriesKey: xKey as string,
          valueKey: yKey as string,
          data: data,
          yMin: hoveredCircleWidth / 2,
          yMax: yMax - hoveredCircleWidth / 2,
          axisConfigs: settingsModel.modelValue[AxisAssignment.Y]
        });

        return {
          ...acc,
          [series]: scale
        };
      }, {});
    }, [stacked, xDomain, xKey, yKey, data, yMax, leftAxisSettings.keys, leftAxisSettings.scale]);

    const firstMeasurementLabel = measurementOptions?.find((it) => it.value === yKey)?.label || '';

    const {
      scale: axisScale,
      tickFormat,
      tickValues
    } = useAxisScale({
      key: !showPlaceholder && yKey,
      scale: yScaleBySeries[xDomain[0]],
      scaleType: settingsModel.modelValue[AxisAssignment.Y][0].scale,
      relative: leftAxisSettings.relative
    });

    const buildSeries = stacked ? buildAreaStackedSeries : buildLineSeries;
    const { series, ancestors, scales } = useMemo(
      () =>
        buildSeries({
          keys,
          data,
          xKey: xKey as string,
          xScale,
          yKey: yKey as string,
          yScale: yScaleBySeries,
          seriesKey: seriesKey as string,
          relative: leftAxisSettings.relative as boolean
        }),
      [keys, data, xKey, xScale, yKey, yScaleBySeries, seriesKey, leftAxisSettings.relative]
    );

    return (
      <LineChartContent
        key={`${id}-line-chart-content`}
        id={id}
        data={data}
        keys={keys}
        xKey={xKey}
        yKey={yKey}
        seriesKey={seriesKey}
        stacked={stacked}
        yMax={yMax}
        xScale={xScale}
        xDomain={xDomain}
        margin={margin}
        width={width}
        height={height}
        tickWidth={tickWidth}
        dynamicWidth={dynamicWidth}
        dynamicHeight={dynamicHeight}
        settingsModel={settingsModel}
        leftAxisSettings={leftAxisSettings}
        seriesAxisSettings={seriesAxisSettings}
        bottomAxisSettings={bottomAxisSettings}
        firstMeasurementLabel={firstMeasurementLabel}
        breakdownAxisOrientation={breakdownAxisOrientation}
        showPlaceholder={showPlaceholder}
        loadedBreakdown={loadedBreakdown}
        includeThumbnail={includeThumbnail}
        colorScale={colorScale}
        xColorScale={xColorScale}
        timeBucket={timeBucket}
        openMedia={openMedia}
        openData={openData}
        series={series}
        scales={scales}
        ancestors={ancestors}
        axisScale={axisScale}
        tickFormat={tickFormat}
        tickValues={tickValues}
      />
    );
  }
);
