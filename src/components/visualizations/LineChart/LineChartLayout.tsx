import { TickFormatter } from '@visx/axis';
import { scaleLinear, scaleLog, scaleTime } from '@visx/scale';
import createLinearScale from '@visx/scale/lib/scales/linear';
import createLogScale from '@visx/scale/lib/scales/log';
import React, { useCallback, useMemo } from 'react';
import { ChartAxisGuidelines } from '#/src/components/visualizations/Chart/ChartAxisGuidelines';
import { ChartYAxis } from '#/src/components/visualizations/Chart/ChartYAxis';
import { createYScale } from '#/src/components/visualizations/Chart/scale/createYScale';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { LineChartBody } from '#/src/components/visualizations/LineChart/LineChartBody';
import { LineChartSeriesHorizontalAxis } from '#/src/components/visualizations/LineChart/LineChartSeriesHorizontalAxis';
import { LineChartSeriesVerticalAxis } from '#/src/components/visualizations/LineChart/LineChartSeriesVerticalAxis';
import { LineChartXBottomAxis } from '#/src/components/visualizations/LineChart/LineChartXBottomAxis';
import { Data } from '#/src/components/visualizations/LineChart/types';
import { hoveredCircleWidth } from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import { usePlaceholder } from '#/src/components/visualizations/LineChart/usePlaceholder';
import { axisTickFormat, normalizeData } from '#/src/components/visualizations/LineChart/utils';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { ColorScale } from '#/src/components/visualizations/utils';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AxisAssignment, TimeBucket } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { FieldRenderFormat, ModelField, ModelFieldType } from '#/src/types/ModelField';
import { formatValueShort } from '#/src/utils/format/formatValueShort';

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
      | 'settingsModel'
      | 'adsAccount'
    > & {
      stacked?: boolean;
      timeBucket?: TimeBucket;
      colorScale: ColorScale;
      xColorScale: ColorScale;
      focusedSeriesAxisKey?: string;
      setFocusedSeriesAxisKey(key?: string | null): void;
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
    xColorScale,
    timeBucket,
    focusedSeriesAxisKey,
    setFocusedSeriesAxisKey
  } = props;

  const { modelFieldsMap } = useModelFields(adsAccount?.id);

  const leftAxisSettings = settingsModel.modelValue[AxisAssignment.Y][0] || {};
  const bottomAxisSettings = settingsModel.modelValue[AxisAssignment.X][0] || {};
  const seriesAxisSettings = settingsModel.modelValue[AxisAssignment.SERIES][0] || {};

  const { breakdownAxisOrientation = width < 640 ? 'horizontal' : 'vertical' } = seriesAxisSettings;

  const xKey = xAxisColumns?.[0];
  const yKey = yAxisColumns?.[0];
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
    yAxisColumns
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

  const totalByX = data.reduce<Record<string, number>>(
    (acc, item) => ({
      ...acc,
      [item[xKey]]: (acc[item[xKey]] || 0) + item[yKey]
    }),
    {}
  );

  const percentage = true;

  const yScaleBySeries = useMemo<Record<number, any>>(() => {
    return xDomain.reduce<Record<string, number>>((acc, series) => {
      const scale = createYScale({
        calcTotal: stacked,
        seriesKey: xKey as string,
        valueKey: yKey as string,
        xKey: seriesKey,
        data: data,
        yMin: hoveredCircleWidth / 2,
        yMax: yMax - hoveredCircleWidth / 2,
        axisConfigs: settingsModel.modelValue[AxisAssignment.Y]
      });

      console.log(
        'yScaleBySeries',
        scale.domain(),
        scale.range(),
        series,
        data.filter((d) => d[xKey] === series),
        data.filter((d) => d[xKey] === series).map((d) => [d[yKey], scale(d[yKey])])
      );

      // scale.tickFormat((d) => (d / totalByX) * 100);

      return {
        ...acc,
        [series]: scale
      };
    }, {});

    return createYScale({
      calcTotal: stacked,
      seriesKey: xKey as string,
      valueKey: yKey as string,
      xKey: seriesKey,
      data,
      yMin: hoveredCircleWidth / 2,
      yMax: yMax - hoveredCircleWidth / 2,
      axisConfigs: settingsModel.modelValue[AxisAssignment.Y]
    });
  }, [stacked, xDomain, xKey, yKey, data, yMax, leftAxisSettings.keys, leftAxisSettings.scale]);

  const firstMeasurementLabel = measurementOptions?.find((it) => it.value === yKey)?.label || '';

  const tickFormat = useCallback(
    (v) => {
      return (
        yKey &&
        (percentage
          ? formatValueShort(v / 100, FieldRenderFormat.PERCENTAGE, adsAccount?.currency)
          : axisTickFormat(yKey, v, modelFieldsMap, adsAccount?.currency))
      );
    },
    [yKey, modelFieldsMap, adsAccount?.currency]
  );

  const logAxisScale = scaleLog({
    nice: true,
    round: true,
    clamp: true,
    domain: [0.1, 100],
    range: [yMax - hoveredCircleWidth / 2, hoveredCircleWidth / 2]
  });

  const axisScale = scaleLinear({
    domain: [0, 100],
    range: [yMax - hoveredCircleWidth / 2, hoveredCircleWidth / 2]
  });

  return (
    <div className={'flex w-full h-full overflow-hidden'}>
      {yKey ? (
        <ChartYAxis
          top={margin.top - hoveredCircleWidth / 2}
          left={margin.left}
          width={margin.left}
          height={height}
          scale={
            percentage
              ? settingsModel.modelValue[AxisAssignment.Y][0].scale === 'log'
                ? logAxisScale
                : axisScale
              : yScaleBySeries[xDomain[0]]
          }
          axisKeys={yAxisColumns}
          colorScale={xColorScale}
          showPlaceholder={showPlaceholder}
          modelFieldsMap={modelFieldsMap}
          settingsModel={settingsModel}
          tickFormat={tickFormat}
        />
      ) : null}

      <div
        className={'overflow-x-auto relative z-30'}
        style={{
          marginTop: `${margin.top - hoveredCircleWidth / 2}px`,
          marginLeft: `-${hoveredCircleWidth / 2}px`,
          marginRight: `-${hoveredCircleWidth / 2}px`
        }}
      >
        <div
          className={'relative z-10'}
          style={{
            marginBottom: `-${hoveredCircleWidth / 2}px`
          }}
        >
          <ChartAxisGuidelines
            left={0}
            top={0}
            width={dynamicWidth}
            height={yMax}
            rowsWidth={dynamicWidth - hoveredCircleWidth}
            rowsLeft={hoveredCircleWidth / 2}
            yLeftScale={leftAxisSettings.guidelines && yScaleBySeries[xDomain[0]]}
            xBottomScale={bottomAxisSettings.guidelines && xScale}
            xBottomNumTicks={xDomain}
          />

          <LineChartBody
            stacked={stacked}
            keys={keys}
            data={data}
            xKey={xKey}
            yKey={yKey}
            seriesKey={seriesKey}
            focusedKey={focusedSeriesAxisKey}
            setFocusedKey={setFocusedSeriesAxisKey}
            xScale={xScale}
            yScaleBySeries={yScaleBySeries}
            relative={percentage}
            width={dynamicWidth}
            height={yMax}
            colorScale={colorScale}
            xColorScale={xColorScale}
            firstMeasurementLabel={firstMeasurementLabel}
            showPlaceholder={showPlaceholder}
            timeBucket={timeBucket}
            adsAccount={adsAccount}
            includeThumbnail={includeThumbnail}
            openData={openData}
            breakdown={loadedBreakdown}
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
            breakdown={loadedBreakdown}
            showPlaceholder={showPlaceholder}
            colorScale={colorScale}
            focusedKey={focusedSeriesAxisKey}
            setFocusedKey={setFocusedSeriesAxisKey}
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
          height={dynamicHeight - 5}
          showPlaceholder={showPlaceholder}
          colorScale={colorScale}
          focusedKey={focusedSeriesAxisKey}
          setFocusedKey={setFocusedSeriesAxisKey}
          breakdown={loadedBreakdown}
          adsAccount={adsAccount}
          includeThumbnail={includeThumbnail && seriesAxisSettings.thumbnails}
          openMedia={openMedia}
          openData={openData}
        />
      ) : null}
    </div>
  );
};
