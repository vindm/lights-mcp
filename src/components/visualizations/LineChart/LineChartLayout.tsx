import { scaleTime } from '@visx/scale';
import React, { useCallback, useContext, useMemo } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField, ModelFieldType } from '#/packages/model-field/types/ModelField';
import { useResizableElement } from '#/packages/ui';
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
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData/useVisualizationData';
import { ColorScale } from '#/src/components/visualizations/utils';
import { AxisScaleType } from '#/src/types/AdBreakdownChartSettingsModel';
import { AdBreakdownSpecsPeriod, AxisAssignment, TimeBucket } from '#/src/types/AdBreakdownModel';

export const LineChartLayout = React.memo(
  (
    props: Omit<ChartProps, 'data' | 'setSelectedColumns' | 'selectedColumns' | 'disableUI'> &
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
        datePeriod: AdBreakdownSpecsPeriod | null;
        countByBreakdown?: Map<string, number>;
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
      onExclude,
      countAdId,
      countByBreakdown,
      showPlaceholder,
      loadedBreakdown,
      includeThumbnail,
      xAxisColumns,
      seriesAxisColumns,
      selectedRows,
      selectedColumns,
      colorScale,
      xColorScale,
      timeBucket,
      datePeriod
    } = props;

    const { disableScales, adsAccountIds, setDisableToolTip, withCompare } =
      useContext(ChartContext);
    const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

    const xKey = xAxisColumns?.[0];
    const yKey = selectedColumns?.[0];

    const yAxesSettings = settingsModel.modelValue[AxisAssignment.Y];

    const leftAxisKeyGroupIndex = 0;
    const leftAxisSettings = yAxesSettings[leftAxisKeyGroupIndex];
    const relative = yAxesSettings[0]?.relative as boolean;
    const scaleType = yAxesSettings[0]?.scale as AxisScaleType;

    const bottomAxisSettings = settingsModel.modelValue[AxisAssignment.X]?.[0] || {};
    const seriesAxisSettings = settingsModel.modelValue[AxisAssignment.SERIES]?.[0] || {};

    const { breakdownAxisOrientation = width < 640 ? 'horizontal' : 'vertical' } =
      seriesAxisSettings;

    const seriesKey = modelFieldsMap
      ? seriesAxisColumns?.find(
          (key) =>
            modelFieldsMap.has(key) &&
            [ModelFieldType.DIMENSION, ModelFieldType.CUSTOM_DIMENSION].includes(
              (modelFieldsMap.get(key) as ModelField).fieldType
            )
        )
      : loadedBreakdown;

    const placeholder = usePlaceholder({
      count: countAdId || selectedRows?.length || 8,
      breakdown: loadedBreakdown as Breakdown,
      yAxisColumns: selectedColumns
    });

    const normalizedLoadedData = useMemo(() => normalizeData(loadedData || [], yKey), [loadedData]);
    const normalizedLoadingData = useMemo(
      () => normalizeData(placeholder.data || [], yKey),
      [placeholder.data]
    );

    const keys = (showPlaceholder ? placeholder.keys : loadedKeys) as string[];
    const data: Data[] = showPlaceholder ? normalizedLoadingData : normalizedLoadedData;

    const tickWidth =
      breakdownAxisOrientation === 'vertical'
        ? timeBucket === TimeBucket.DAILY
          ? 80
          : 50
        : timeBucket === TimeBucket.DAILY
          ? 100
          : 70;

    const {
      ref,
      value: sidebarWidth,
      staticValue: staticSidebarWidth,
      isResizing,
      handleHandlerPointerDown
    } = useResizableElement({
      generation: 2,
      minValue: 81,
      defaultValue: breakdownAxisOrientation === 'vertical' ? Math.max(width / 6, 180) : 0,
      maxValue: width / 2,
      storageKey:
        width > 600 && breakdownAxisOrientation === 'vertical' ? 'line-chart-sidebar-width' : '',
      parseStorage: useCallback((val: number) => (val ? width * val : val), [width]),
      formatStorage: useCallback((val: number) => (val ? val / width : val), [width]),
      onStart: useCallback(() => setDisableToolTip(true), []),
      onEnd: useCallback(() => setDisableToolTip(false), [])
    });

    const margin = useMemo(
      () => ({
        top: disableScales ? 16 : 46,
        bottom: disableScales ? 0 : 30,
        left: disableScales ? 0 : 55,
        right: disableScales
          ? 0
          : (breakdownAxisOrientation === 'vertical' && staticSidebarWidth) || 0
      }),
      [staticSidebarWidth, breakdownAxisOrientation]
    );

    const offset = useMemo(
      () => ({
        top: hoveredCircleWidth / 2 + 16,
        right: hoveredCircleWidth / 2,
        bottom: hoveredCircleWidth / 2 + 16,
        left: hoveredCircleWidth / 2
      }),
      []
    );

    const bodyWidth = width - margin.left - margin.right + offset.left + offset.right;

    const seriesAxisWidth = Math.max(
      Math.max(keys.length * tickWidth + margin.right, bodyWidth),
      keys.length * 100 + (keys.length - 1) * 24
    );

    const footerHeight =
      disableScales || breakdownAxisOrientation === 'vertical'
        ? 0
        : includeThumbnail
          ? seriesAxisWidth > bodyWidth
            ? 101
            : 93
          : 65;
    const dynamicHeight = height - footerHeight;

    const xMax = bodyWidth;
    const yMax = dynamicHeight - margin.top - margin.bottom + offset.top + offset.bottom;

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
          range: [offset.left, xMax - offset.right]
        }),
      [xDomain, xMax, offset]
    );

    const yScaleBySeries = useMemo<Record<number, any>>(() => {
      return xDomain.reduce<Record<string, number>>((acc, series) => {
        const scale = createYScale({
          data: withCompare
            ? [
                ...data,
                ...data.map((d) =>
                  d.previousPeriod ? { ...d, [yKey]: d.previousPeriod[yKey], y: d.prev.y } : d
                )
              ]
            : data,
          keys: [yKey],
          type: scaleType,
          yMin: offset.top,
          yMax: yMax - offset.bottom,
          calcTotal: stacked,
          seriesKey: xKey as string
        });

        return {
          ...acc,
          [series]: scale
        };
      }, {});
    }, [stacked, xDomain, xKey, yKey, data, yMax, scaleType, offset]);

    const firstMeasurementLabel = measurementOptions?.find((it) => it.value === yKey)?.label || '';

    const {
      scale: axisScale,
      tickFormat,
      tickValues
    } = useAxisScale({
      key: !showPlaceholder ? yKey : '',
      scale: yScaleBySeries[xDomain[0]],
      scaleType,
      relative,
      height
    });

    const buildSeries = stacked ? buildAreaStackedSeries : buildLineSeries;
    const { series, ancestors, scales } = useMemo(
      () =>
        buildSeries({
          keys,
          data,
          xKey: xKey as string,
          yKey: yKey as string,
          seriesKey: seriesKey as string,
          xScale,
          yScale: yScaleBySeries,
          relative
        }),
      [keys, data, xKey, xScale, yKey, yScaleBySeries, seriesKey, relative]
    );

    return (
      <LineChartContent
        key={`${id}-line-chart-content`}
        ref={ref}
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
        offset={offset}
        width={width}
        height={height}
        tickWidth={tickWidth}
        dynamicWidth={bodyWidth}
        dynamicHeight={dynamicHeight}
        settingsModel={settingsModel}
        leftAxisSettings={leftAxisSettings}
        leftAxisKeyGroupIndex={leftAxisKeyGroupIndex}
        seriesAxisSettings={seriesAxisSettings}
        bottomAxisSettings={bottomAxisSettings}
        firstMeasurementLabel={firstMeasurementLabel}
        breakdownAxisOrientation={breakdownAxisOrientation}
        showPlaceholder={showPlaceholder}
        loadedBreakdown={loadedBreakdown}
        countByBreakdown={countByBreakdown}
        includeThumbnail={includeThumbnail}
        colorScale={colorScale}
        xColorScale={xColorScale}
        timeBucket={timeBucket}
        openMedia={openMedia}
        openData={openData}
        onExclude={onExclude}
        series={series}
        scales={scales}
        ancestors={ancestors}
        axisScale={axisScale}
        tickFormat={tickFormat}
        tickValues={tickValues}
        sidebarWidth={sidebarWidth}
        isSidebarResizing={isResizing}
        onSidebarHandlerMouseDown={handleHandlerPointerDown}
        datePeriod={datePeriod}
      />
    );
  }
);
