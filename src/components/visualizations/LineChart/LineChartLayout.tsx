import { scaleTime } from '@visx/scale';
import React, { useCallback, useContext, useMemo } from 'react';
import { AxisScaleType } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import {
  AdBreakdownSpecsPeriod,
  AxisAssignment,
  TimeBucket
} from '#/packages/model/types/AdBreakdownModel';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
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
import { ColorScale, buildDataAxisKey } from '#/src/components/visualizations/utils';
import { getKeysBySide } from '../BarChart/utils';

export const LineChartLayout = (
  props: Omit<ChartProps, 'data' | 'setSelectedColumns' | 'selectedColumns' | 'disableUI'> &
    Pick<
      IVisualizationData,
      | 'data'
      | 'keys'
      | 'selectedRows'
      | 'selectedColumns'
      | 'showPlaceholder'
      | 'includeThumbnail'
      | 'xAxisColumns'
      | 'yAxisColumns'
      | 'seriesAxisColumns'
      | 'settingsModel'
    > & {
      stacked?: boolean;
      gradient?: boolean;
      positive?: boolean;
      timeBucket?: TimeBucket;
      colorScale: ColorScale;
      xColorScale: ColorScale;
      datePeriod: AdBreakdownSpecsPeriod | null;
      countByBreakdown?: Map<string, number>;
      multipleLineMetricsMode?: boolean;
    }
) => {
  const {
    id,
    data: loadedData,
    settingsModel,
    stacked,
    gradient,
    positive,
    width,
    height,
    measurementOptions,
    openMedia,
    openData,
    onExclude,
    onExcludeOthers,
    countAdId,
    countByBreakdown,
    showPlaceholder,
    includeThumbnail,
    xAxisColumns,
    seriesAxisColumns,
    selectedRows,
    selectedColumns,
    colorScale,
    xColorScale,
    timeBucket,
    focusedSeriesAxisKey,
    setFocusedAxisKey,
    multipleLineMetricsMode
  } = props;

  const { breakdowns, disableScales, disableGuidelines, setDisableToolTip, compareDateRange } =
    useContext(ChartContext);

  const loadedKeys = useMemo(
    () => Array.from(new Set(loadedData?.map((d) => buildDataAxisKey(d, breakdowns)))),
    [loadedData, breakdowns]
  );

  const xKey = xAxisColumns?.[0];
  const yKeys = selectedColumns as string[];
  const seriesKeys = useMemo(
    () => seriesAxisColumns?.filter((key) => breakdowns.includes(key)) || breakdowns,
    [breakdowns, seriesAxisColumns]
  );

  const yAxesSettings = settingsModel.modelValue[AxisAssignment.Y];

  const leftAxisKeyGroupIndex = 0;
  const rightAxisKeyGroupIndex = 1;
  const leftAxisSettings = yAxesSettings[leftAxisKeyGroupIndex];
  const rightAxisSettings = yAxesSettings[rightAxisKeyGroupIndex];
  const relative = yAxesSettings[0]?.relative as boolean;
  const scaleType = yAxesSettings[0]?.scale as AxisScaleType;

  const bottomAxisSettings = settingsModel.modelValue[AxisAssignment.X]?.[0] || {};
  const seriesAxisSettings = settingsModel.modelValue[AxisAssignment.SERIES]?.[0] || {};

  const { breakdownAxisOrientation = width < 640 || yKeys.length > 1 ? 'horizontal' : 'vertical' } =
    seriesAxisSettings;

  const placeholder = usePlaceholder({
    count: countAdId || selectedRows?.length || 8,
    breakdowns: breakdowns as Breakdown[],
    yAxisColumns: selectedColumns
  });

  const normalizedLoadedData = useMemo(
    () => normalizeData(loadedData || [], yKeys),
    [loadedData, yKeys]
  );
  const normalizedLoadingData = useMemo(
    () => normalizeData(placeholder.data || [], yKeys),
    [placeholder.data, yKeys]
  );

  const keys = (showPlaceholder ? placeholder.keys : loadedKeys) as string[];
  const data = (showPlaceholder ? normalizedLoadingData : normalizedLoadedData) as Data[];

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
    onStart: useCallback(() => setDisableToolTip(true), [setDisableToolTip]),
    onEnd: useCallback(() => setDisableToolTip(false), [setDisableToolTip])
  });

  const [leftAxisConfigs, rightAxisConfigs] = useMemo(
    () => getKeysBySide(yAxesSettings),
    [yAxesSettings]
  );

  const withRightYAxis = Boolean(
    !disableScales &&
      !disableGuidelines &&
      rightAxisConfigs[0]?.keys?.length &&
      keys.length === 1 &&
      !stacked
  );

  const margin = useMemo(
    () => ({
      top: disableScales || disableGuidelines ? 16 : 46,
      bottom: disableScales || disableGuidelines ? 0 : 30,
      left: disableScales || disableGuidelines ? 0 : 55,
      right:
        disableScales || disableGuidelines
          ? 0
          : breakdownAxisOrientation === 'vertical'
            ? staticSidebarWidth
            : withRightYAxis
              ? 55
              : 0
    }),
    [staticSidebarWidth, breakdownAxisOrientation, disableScales, disableGuidelines, withRightYAxis]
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
    disableScales || disableGuidelines || breakdownAxisOrientation === 'vertical'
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

  const yScale = useMemo(() => {
    const rightAxisKeys = rightAxisConfigs[0]?.keys || [];
    const leftAxisKeys =
      rightAxisKeys.length > 0 && withRightYAxis
        ? yKeys.filter((key) => !rightAxisKeys.includes(key.replace('-prev', '')))
        : yKeys;

    const scale = createYScale({
      data: compareDateRange
        ? [
            ...data,
            ...data.map((d) =>
              d.previousPeriod ? { ...d, [yKeys[0]]: d.previousPeriod[yKeys[0]], y: d.prev?.y } : d
            )
          ]
        : data,
      keys: leftAxisKeys,
      type: scaleType,
      yMin: offset.top,
      yMax: yMax - offset.bottom,
      calcTotal: stacked,
      seriesKey: xKey as string
    });

    return scale;
  }, [
    stacked,
    xKey,
    yKeys,
    data,
    yMax,
    scaleType,
    offset,
    compareDateRange,
    rightAxisConfigs,
    withRightYAxis
  ]);

  const yScaleBySeries = useMemo<Record<number, any>>(() => {
    return xDomain.reduce<Record<string, number>>((acc, series) => {
      return {
        ...acc,
        [series]: yScale
      };
    }, {});
  }, [yScale, xDomain]);

  const rightAxisYScale = useMemo(() => {
    const rightAxisKeys = rightAxisConfigs[0]?.keys || [];
    if (rightAxisKeys.length === 0) {
      return yScale;
    }

    const scale = createYScale({
      data: compareDateRange
        ? [
            ...data,
            ...data.map((d) =>
              d.previousPeriod && rightAxisKeys[0]
                ? { ...d, [rightAxisKeys[0]]: d.previousPeriod[rightAxisKeys[0]], y: d.prev?.y }
                : d
            )
          ]
        : data,
      keys: rightAxisKeys,
      type: rightAxisConfigs[0]?.scale || scaleType,
      yMin: offset.top,
      yMax: yMax - offset.bottom,
      calcTotal: false,
      seriesKey: xKey as string
    });

    return scale;
  }, [data, rightAxisConfigs, scaleType, offset, yMax, xKey, yScale, compareDateRange]);

  const rightAxisYScaleBySeries = useMemo<Record<number, any>>(() => {
    return xDomain.reduce<Record<string, number>>((acc, series) => {
      return {
        ...acc,
        [series]: rightAxisYScale
      };
    }, {});
  }, [rightAxisYScale, xDomain]);

  const firstMeasurementLabel =
    measurementOptions?.find((it) => it.value === yKeys[0])?.label || '';

  // Use focused series axis key to determine which metric to format Y-axis for
  const focusedMetricKey = focusedSeriesAxisKey || yKeys[0];

  const focusedLeftAxisKeyGroup =
    focusedMetricKey &&
    leftAxisConfigs.find((group) => group.keys?.includes(focusedMetricKey?.replace('-prev', '')));

  const focusedRightAxisKeyGroup =
    focusedMetricKey &&
    rightAxisConfigs.find((group) => group.keys?.includes(focusedMetricKey?.replace('-prev', '')));

  const leftAxisKeyGroup = focusedLeftAxisKeyGroup || leftAxisConfigs[0];
  const rightAxisKeyGroup = focusedRightAxisKeyGroup || rightAxisConfigs[0];

  const {
    scale: leftAxisScale,
    tickFormat: leftAxisTickFormat,
    tickValues: leftAxisTickValues
  } = useAxisScale({
    key: !showPlaceholder && leftAxisKeyGroup?.keys?.[0]?.replace('-prev', ''),
    scale: yScaleBySeries[xDomain[0]],
    scaleType: leftAxisKeyGroup?.scale || scaleType,
    relative: leftAxisKeyGroup?.relative || relative,
    height
  });

  const {
    scale: rightAxisScale,
    tickFormat: rightAxisTickFormat,
    tickValues: rightAxisTickValues
  } = useAxisScale({
    key: !showPlaceholder && rightAxisKeyGroup?.keys?.[0]?.replace('-prev', ''),
    scale: rightAxisYScaleBySeries[xDomain[0]],
    scaleType: rightAxisKeyGroup?.scale || scaleType,
    relative: rightAxisKeyGroup?.relative || relative,
    height
  });

  const axisScale = leftAxisScale;
  const tickFormat = leftAxisTickFormat;
  const tickValues = leftAxisTickValues;

  const combinedYScale = useMemo(() => {
    const rightAxisKeys = rightAxisConfigs[0]?.keys || [];
    const scaleMap: Record<string, any> = {};

    if (rightAxisKeys.length === 0 || !withRightYAxis) {
      yKeys.forEach((key) => {
        scaleMap[key] = yScale;
      });
      return scaleMap;
    }

    yKeys.forEach((key) => {
      const cleanKey = key.replace('-prev', '');
      if (rightAxisKeys.includes(cleanKey)) {
        scaleMap[key] = rightAxisYScale;
      } else {
        scaleMap[key] = yScale;
      }
    });

    return scaleMap;
  }, [yScale, rightAxisYScale, yKeys, rightAxisConfigs, withRightYAxis]);

  const buildSeries = stacked ? buildAreaStackedSeries : buildLineSeries;
  const { series, ancestors, scales } = useMemo(
    () =>
      buildSeries({
        keys,
        data,
        xKey: xKey as string,
        yKeys: yKeys as string[],
        seriesKeys: seriesKeys as string[],
        xScale,
        yScale: stacked ? yScaleBySeries : combinedYScale,
        relative
      }),
    [
      keys,
      data,
      xKey,
      xScale,
      yKeys,
      combinedYScale,
      yScaleBySeries,
      seriesKeys,
      relative,
      buildSeries,
      stacked
    ]
  );

  return (
    <LineChartContent
      key={`${id}-line-chart-content`}
      ref={ref}
      id={id}
      data={data}
      keys={keys}
      xKey={xKey}
      yKeys={yKeys}
      seriesKeys={seriesKeys}
      stacked={stacked}
      gradient={gradient}
      positive={positive}
      yMax={yMax}
      xScale={xScale}
      xDomain={xDomain}
      margin={margin}
      offset={offset}
      leftAxisConfigs={leftAxisConfigs}
      rightAxisConfigs={rightAxisConfigs}
      width={width}
      height={height}
      tickWidth={tickWidth}
      dynamicWidth={bodyWidth}
      dynamicHeight={dynamicHeight}
      settingsModel={settingsModel}
      leftAxisSettings={leftAxisSettings}
      rightAxisSettings={rightAxisSettings}
      leftAxisKeyGroupIndex={leftAxisKeyGroupIndex}
      rightAxisKeyGroupIndex={rightAxisKeyGroupIndex}
      withRightYAxis={withRightYAxis}
      seriesAxisSettings={seriesAxisSettings}
      bottomAxisSettings={bottomAxisSettings}
      firstMeasurementLabel={firstMeasurementLabel}
      breakdownAxisOrientation={breakdownAxisOrientation}
      showPlaceholder={showPlaceholder}
      countByBreakdown={countByBreakdown}
      multipleLineMetricsMode={multipleLineMetricsMode}
      includeThumbnail={includeThumbnail}
      colorScale={colorScale}
      xColorScale={xColorScale}
      timeBucket={timeBucket}
      openMedia={openMedia}
      openData={openData}
      onExclude={onExclude}
      onExcludeOthers={onExcludeOthers}
      series={series}
      scales={scales}
      ancestors={ancestors}
      axisScale={axisScale}
      tickFormat={tickFormat}
      tickValues={tickValues}
      rightAxisScale={rightAxisScale}
      rightAxisTickFormat={rightAxisTickFormat}
      rightAxisTickValues={rightAxisTickValues}
      sidebarWidth={sidebarWidth}
      isSidebarResizing={isResizing}
      onSidebarHandlerMouseDown={handleHandlerPointerDown}
      focusedSeriesAxisKey={focusedSeriesAxisKey}
      setFocusedAxisKey={setFocusedAxisKey}
    />
  );
};
