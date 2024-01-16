'use client';
import React, { useMemo } from 'react';
import { curveCatmullRom } from '@visx/curve';
import { classNames, objectHash, Skeleton, DropdownLabel, LoaderOverlay } from '#/packages/ui';
import { scaleLinear, scaleTime } from '@visx/scale';
import { useTooltip, useTooltipInPortal } from '@visx/tooltip';
import { localPoint } from '@visx/event';
import { AxisBottom, AxisLeft } from '@visx/axis';
import { timeFormat } from 'd3-time-format';
import { Group } from '@visx/group';
import { Bar, Circle } from '@visx/shape';
import { voronoi } from '@visx/voronoi';
import { MeasurementOption, ModelFields } from '#/src/api/datamodel';
import { ChartType } from '#/src/types/ChartType';
import { AdBreakdownModel } from '#/src/hooks/AdBreakdownModel';
import { MetricsDropdown } from '#/src/components/metrics/MetricsDropdown';
import { MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import { getFullMetricValueLabel } from '#/src/components/metrics/utils';
import { getAdBreakdownItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import { ItemVisualized, MeasurementVisualized } from '../types';
import {
  axisLineClassName,
  formatBreakdownLabel,
  placeholderColorScale,
  tickLabelClassName,
  tickLineClassName
} from '../utils';
import { useVisualizationQueryResult } from '../useVisualizationQueryResult';
import { ChartLayout } from '../ChartLayout';
import { EmptyChart } from '../EmptyChart';
import { Thumbnail } from '../../Thumbnail';
import { ChartTooltip } from '../ChartTooltip';
import { AxisHeader } from '../AxisHeader';
import { usePlaceholder } from './usePlaceholder';
import { LineChartContext } from './LineChartContext';
import { LinePath } from './LinePath';

type LineChartProps = {
  model: AdBreakdownModel;
  modelFields: ModelFields[];
  isEmptyFiltered?: boolean;
  isModelUpdating: boolean;
  measurementOptions?: MeasurementOption[];
  countAdId?: number;
  width: number;
  height: number;
  disabled?: boolean;
  visualizedItems: ItemVisualized[];
  visualizedItemsColorScale: (key: string) => string;
  onVisualizedMeasurementsChanged: (items: MeasurementVisualized[]) => void;
  openData?: (data: any) => void;
  openMedia?: (data: any) => void;
};

interface TooltipData {
  x?: number;
  y?: number;
  dateStart: any;
  thumbnailDataUrl: any;

  [props: string]: any;
}

interface TooltipArg {
  tooltipData: TooltipData | undefined;
  tooltipLeft: number | undefined;
  tooltipTop: number | undefined;
}

interface UseTypedTooltipReturn {
  tooltipData: TooltipData | undefined;
  tooltipLeft: number | undefined;
  tooltipTop: number | undefined;
  tooltipOpen: boolean;
  showTooltip: (arg: TooltipArg) => void;
  hideTooltip: () => void;
}

export default function LineChart(props: LineChartProps) {
  const {
    model,
    modelFields,
    isEmptyFiltered,
    isModelUpdating,
    measurementOptions,
    visualizedItems,
    visualizedItemsColorScale,
    onVisualizedMeasurementsChanged,
    openMedia,
    openData,
    countAdId
  } = props;

  const modelData = model.modelData;

  const {
    isLoading,
    data: loadedData,
    keys: loadedKeys,
    measurements: loadedMeasurements,
    loadedBreakdown,
    includeThumbnail
  } = useVisualizationQueryResult({
    type: ChartType.LINE,
    model,
    isModelUpdating,
    visualizedItems,
    getKeys: () => visualizedItems.map((selected) => selected.breakDown)
  });

  const placeholder = usePlaceholder({
    count: countAdId || visualizedItems.length || 8,
    breakdown: loadedBreakdown,
    model
  });

  const showPlaceholder = isLoading && !isEmptyFiltered && !loadedData?.length;
  const measurements = showPlaceholder ? placeholder.measurements : loadedMeasurements;
  const data = showPlaceholder ? placeholder.data : loadedData;
  const keys = showPlaceholder ? placeholder.keys : loadedKeys;

  const colorScale = showPlaceholder ? placeholderColorScale : visualizedItemsColorScale;

  const measurement = measurements[0];
  const series = keys.map((k) => {
    const value = data.filter((d) => d[loadedBreakdown] === k)[0];
    const d = data
      .filter((d) => d[loadedBreakdown] === k)
      .map((d) => ({ x: d.dateStart, y: d[measurement] }));
    d.sort((a, b) => a.x - b.x);
    return { key: k, thumbnailUrl: value?.thumbnailUrl, data: d };
  });

  const xDomain = Array.from(new Set((data || []).map((d) => d.dateStart))).sort((a, b) => a - b);

  const hoveredCircleWidth = 16;

  const margin = { top: 54, bottom: 40, left: 45, right: hoveredCircleWidth };
  const dynamicWidth = Math.max(
    Math.max(keys.length * 70 + margin.right, props.width - margin.left),
    visualizedItems.length * 100 + (visualizedItems.length - 1) * 24
  );
  const footerHeight = includeThumbnail ? 102 : 52;
  const dynamicHeight = props.height - footerHeight;

  const xMax = dynamicWidth - margin.right;
  const yMax = dynamicHeight - margin.top - margin.bottom;

  const xScale = scaleTime<number>({
    domain: [
      Math.min(...(data || []).map((d) => d.dateStart)),
      Math.max(...(data || []).map((d) => d.dateStart))
    ],
    range: [0, xMax]
  });

  const yScale = scaleLinear<number>({
    domain: [0, Math.max(...(data || []).map((d) => d[measurement]))],
    range: [yMax, 0]
  });

  const firstMeasurementName =
    keys.length >= 0 ? modelFields.find((it) => it.propertyName == measurement)?.name : '';

  const contextValue = {
    data,
    breakdown: loadedBreakdown,
    includeThumbnail,
    openData: props.openData
  };

  const { tooltipData, tooltipLeft, tooltipTop, tooltipOpen, showTooltip, hideTooltip } =
    useTooltip() as UseTypedTooltipReturn;

  // If you don't want to use a Portal, simply replace `TooltipInPortal` below with
  // `Tooltip` or `TooltipWithBounds` and remove `containerRef`
  const { containerRef, containerBounds } = useTooltipInPortal({
    // use TooltipWithBounds
    detectBounds: true,
    // when tooltip containers are scrolled, this will correctly update the Tooltip position
    scroll: true
  });

  const voronoiLayout = useMemo(
    () =>
      voronoi<any>({
        x: (d) => xScale(d.dateStart) ?? 0,
        y: (d) => yScale(d[measurement]) ?? 0,
        width: dynamicWidth - margin.right,
        height: dynamicHeight - margin.top - margin.bottom
      })(data),
    [dynamicWidth, dynamicHeight, xScale, yScale]
  );

  const handleMouseOver = (event: React.PointerEvent<SVGGElement>) => {
    const point = localPoint((event.target as SVGGElement)['ownerSVGElement'] as Element, event);
    const neighborRadius = 50;

    if (!point) {
      return;
    }

    const closest = voronoiLayout.find(point.x, point.y - margin.top, neighborRadius);

    if (closest) {
      showTooltip({
        tooltipLeft:
          (xScale(closest.data.dateStart) || 0) + containerBounds.left + hoveredCircleWidth,
        tooltipTop: (yScale(closest.data[measurement]) || 0) + containerBounds.top + margin.top,
        tooltipData: closest.data
      });
    }
  };

  return (
    <ChartLayout
      model={model}
      selectedChartType={ChartType.LINE}
      chartOptions={
        <div className='flex-1'>
          {measurementOptions ? (
            <MetricsDropdown
              withChevron
              buttonProps={{ isStatic: props.disabled }}
              selectionMode={'single'}
              selectedKeys={[modelData.vizMeasurements?.LINE[0]]}
              options={measurementOptions}
              label={
                <DropdownLabel
                  label={
                    measurementOptions?.find(
                      (it) => it.value === modelData.vizMeasurements?.LINE[0]
                    )?.label
                  }
                />
              }
              onAction={(v) => {
                onVisualizedMeasurementsChanged([v]);
              }}
            />
          ) : (
            <MetricsTagsPlaceholder count={1} />
          )}
        </div>
      }
    >
      <div
        className='relative overflow-x-auto overflow-y-hidden'
        style={{
          height: `${props.height}px`,
          width: `${props.width}px`
        }}
      >
        <LoaderOverlay
          isLoading={isLoading && !showPlaceholder}
          isInitialLoading={isLoading && !data?.length}
        />
        {data?.length ? (
          <LineChartContext.Provider value={contextValue}>
            <div className={'flex w-full overflow-hidden'}>
              <div className={'relative -mr-2 z-0'}>
                <AxisHeader label={firstMeasurementName} top={margin.top} />
                <svg
                  className={'sticky left-0 shrink-0'}
                  width={margin.left}
                  height={props.height}
                  viewBox={`0 0 ${margin.left} ${props.height}`}
                >
                  <AxisLeft
                    scale={yScale}
                    top={margin.top}
                    left={margin.left}
                    axisLineClassName={axisLineClassName}
                    tickLineProps={{ className: tickLineClassName }}
                    tickLabelProps={{
                      className: tickLabelClassName,
                      visibility: showPlaceholder ? 'hidden' : undefined
                    }}
                  />
                </svg>
              </div>

              <div className={'overflow-x-auto relative z-10'}>
                <svg
                  ref={containerRef}
                  width={dynamicWidth}
                  height={dynamicHeight}
                  viewBox={`0 0 ${dynamicWidth} ${dynamicHeight}`}
                >
                  <AxisBottom
                    scale={xScale}
                    top={yMax + margin.top}
                    left={hoveredCircleWidth / 2}
                    axisLineClassName={axisLineClassName}
                    tickLineProps={{ className: tickLineClassName }}
                    tickLabelProps={(v, i) => ({
                      className: tickLabelClassName,
                      textAnchor: i === 0 ? 'start' : i === xDomain.length - 1 ? 'end' : 'middle',
                      visibility: showPlaceholder ? 'hidden' : undefined
                    })}
                    tickValues={xDomain}
                    tickFormat={(v: any, i) =>
                      dynamicWidth > xDomain.length * 55 || i % 2 === 0
                        ? timeFormat('%b %d')(new Date(v))
                        : ''
                    }
                  />

                  <Group top={margin.top} left={8}>
                    {series.map((s: any, i: number) => (
                      <LinePath
                        key={s.key + ':' + i}
                        curve={curveCatmullRom}
                        strokeWidth={2}
                        data={s.data}
                        color={colorScale(s.key)}
                        x={(d: any) => xScale(d.x) ?? 0}
                        y={(d: any) => yScale(d.y) ?? 0}
                      />
                    ))}

                    {data.map((point, i) => {
                      const selected = objectHash(tooltipData) == objectHash(point);

                      return (
                        <Circle
                          key={`point-${point}-${i}`}
                          className={classNames(
                            `dot`,
                            `stroke-[3px] stroke-${colorScale(point[loadedBreakdown])}`,
                            selected ? 'fill-white' : `fill-${colorScale(point[loadedBreakdown])}`
                          )}
                          cx={xScale(point.dateStart)}
                          cy={yScale(point[measurement])}
                          r={selected ? 6 : 2}
                        />
                      );
                    })}
                  </Group>
                  <Bar
                    x={0}
                    y={0}
                    width={dynamicWidth}
                    height={dynamicHeight}
                    fill='transparent'
                    rx={14}
                    onPointerMove={handleMouseOver}
                    onPointerLeave={hideTooltip}
                  />
                </svg>
                <div
                  className='w-full flex flex-1 justify-evenly'
                  style={{
                    width: dynamicWidth,
                    paddingLeft: 0,
                    paddingRight: margin.right
                  }}
                >
                  {keys.map((k) => {
                    const firstValue = data.find((d) => d[loadedBreakdown] === k);

                    return (
                      <div
                        key={k}
                        style={{
                          width:
                            (dynamicWidth - margin.right - 24 * (keys.length - 1)) / keys.length
                        }}
                        className={classNames(
                          'flex flex-col justify-center items-center truncate justify-center',
                          includeThumbnail ? '' : 'cursor-pointer'
                        )}
                        onClick={includeThumbnail ? undefined : () => openData?.(firstValue)}
                      >
                        <div
                          className={classNames(
                            'inline-block relative rounded',
                            `border-[2px] border-solid border-${colorScale(k)}`,
                            { 'w-full': !includeThumbnail }
                          )}
                        >
                          {includeThumbnail && (
                            <Thumbnail
                              width={48}
                              height={48}
                              loading={showPlaceholder}
                              className={classNames('m-px w-12 h-12 rounded')}
                              src={firstValue?.thumbnailUrl}
                              onClick={() => openMedia?.(firstValue)}
                            />
                          )}
                        </div>
                        {firstValue && (
                          <div
                            className={
                              'flex flex-col truncate max-w-full cursor-pointer pt-2 pb-1 gap-y-1 items-center'
                            }
                            onClick={includeThumbnail ? () => openData?.(firstValue) : null}
                          >
                            <Skeleton active={showPlaceholder}>
                              <span className='text-xs truncate text-center font-sans font-medium max-w-full leading-[13.5px]'>
                                {includeThumbnail
                                  ? firstValue[loadedBreakdown]
                                  : formatBreakdownLabel(
                                      loadedBreakdown,
                                      firstValue[loadedBreakdown]
                                    )}
                              </span>
                            </Skeleton>
                            {includeThumbnail ? null : (
                              <Skeleton active={showPlaceholder}>
                                <span className='text-xs truncate text-center font-sans font-medium text-gray-500 max-w-full leading-[13.5px]'>
                                  {showPlaceholder
                                    ? '10 ads'
                                    : getAdBreakdownItemsCountLabel(firstValue)}
                                </span>
                              </Skeleton>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </LineChartContext.Provider>
        ) : isEmptyFiltered ? (
          <EmptyChart />
        ) : null}
        <ChartTooltip
          isOpen={tooltipOpen}
          position={{ x: tooltipLeft || 0, y: tooltipTop || 0 }}
          breakDown={tooltipData?.[loadedBreakdown]}
          adsCount={tooltipData?.countAdId}
          thumbnailUrl={includeThumbnail && tooltipData?.thumbnailUrl}
        >
          <div className={'flex items-center gap-x-1'}>
            <div className={'grow'}>Date</div>
            <div>{timeFormat('%b %d')(new Date(tooltipData?.dateStart))}</div>
          </div>
          <div className={'flex items-center gap-x-1'}>
            <div className={'grow'}>{firstMeasurementName}</div>
            <div>
              {tooltipData &&
                getFieldLabel(
                  {
                    key: measurement,
                    value: tooltipData?.[measurement]
                  },
                  modelFields
                )}
            </div>
          </div>
        </ChartTooltip>
      </div>
    </ChartLayout>
  );
}

export const getFieldLabel = (item, modelFields) => {
  const { key, value } = item;
  const format = modelFields?.filter((it) => it.propertyName === key)[0]?.renderFormat;

  return getFullMetricValueLabel(value, format);
};
