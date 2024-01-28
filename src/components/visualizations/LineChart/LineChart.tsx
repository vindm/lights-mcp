'use client';
import React, { useMemo } from 'react';
import { curveCatmullRom } from '@visx/curve';
import { classNames, DropdownLabel, MenuKey, objectHash, Skeleton } from '#/packages/ui';
import { scaleLinear, scaleTime } from '@visx/scale';
import { useTooltip, useTooltipInPortal } from '@visx/tooltip';
import { localPoint } from '@visx/event';
import { AxisBottom, AxisLeft } from '@visx/axis';
import { timeFormat } from 'd3-time-format';
import { Group } from '@visx/group';
import { Bar, Circle } from '@visx/shape';
import { voronoi } from '@visx/voronoi';
import { MeasurementOption, ModelFields } from '#/src/api/datamodel';
import { AdBreakdownModel, AxisAssignment } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { MetricsDropdown } from '#/src/components/metrics/MetricsDropdown';
import { MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import { getFullMetricValueLabel } from '#/src/components/metrics/utils';
import { getAdBreakdownItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import { MeasurementVisualized } from '../types';
import {
  axisLineClassName,
  formatBreakdownLabel,
  placeholderColorScale,
  tickLabelClassName,
  tickLineClassName
} from '../utils';
import { useVisualizationQueryResult } from '../useVisualizationQueryResult';
import { ChartLayout } from '../ChartLayout';
import { Thumbnail } from '../../Thumbnail';
import { ChartTooltip } from '../ChartTooltip';
import { AxisHeader } from '../AxisHeader';
import { usePlaceholder } from './usePlaceholder';
import { LineChartContext } from './LineChartContext';
import { LinePath } from './LinePath';
import {
  Data,
  Series,
  SeriesDatum,
  TooltipData,
  UseTypedTooltipReturn
} from '#/src/components/visualizations/LineChart/types';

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
  visualizedItemsColorScale: (key: string) => string;
  onVisualizedMeasurementsChanged: (items: MeasurementVisualized[]) => void;
  openData?: (data: any) => void;
  openMedia?: (data: any) => void;
};

const hoveredCircleWidth = 16;

export default function LineChart(props: LineChartProps) {
  const {
    model,
    modelFields,
    isEmptyFiltered,
    isModelUpdating,
    measurementOptions,
    visualizedItemsColorScale,
    onVisualizedMeasurementsChanged,
    openMedia,
    openData,
    countAdId
  } = props;

  const {
    isLoading,
    data: loadedData,
    keys: loadedKeys,
    loadedBreakdown,
    visualizedItems,
    visualization,
    includeThumbnail
  } = useVisualizationQueryResult({
    type: ChartType.LINE,
    model,
    isModelUpdating,
    getKeys: ({ visualizedItems }) => visualizedItems || []
  });

  // const visualization = model.modelData.visualizations[ChartType.LINE];

  const xAxisColumn = visualization.columns.find(
    (column) => column.axisAssignment === AxisAssignment.X
  );
  const yAxisColumn = visualization.columns.find(
    (column) => column.axisAssignment === AxisAssignment.Y
  );
  const seriesColumn = visualization.columns.find(
    (column) => column.axisAssignment === AxisAssignment.SERIES
  );

  const xKey = xAxisColumn?.propertyName as string;
  const yKey = yAxisColumn?.propertyName as string;
  const seriesKey = seriesColumn?.propertyName as string;

  const placeholder = usePlaceholder({
    count: countAdId || visualizedItems?.length || 8,
    breakdown: loadedBreakdown,
    model
  });

  const showPlaceholder = isLoading && !isEmptyFiltered && !loadedData?.length;
  const keys = (showPlaceholder ? placeholder.keys : loadedKeys) as string[];
  const data: Data[] = (showPlaceholder ? placeholder.data : loadedData).map((item: Data) => ({
    ...item,
    [xKey]: new Date(item[xKey]).getTime()
  }));

  const colorScale = showPlaceholder ? placeholderColorScale : visualizedItemsColorScale;

  const series: Series[] = keys.map((k) => {
    const values = data.filter((d) => d[seriesKey] === k);

    const d: { x: Date; y: number }[] = values.map((d) => ({
      x: d[xKey],
      y: d[yKey]
    }));

    d.sort((a, b) => Number(a.x) - Number(b.x));

    return { key: k, thumbnailUrl: values?.[0]?.thumbnailUrl, data: d };
  });

  const xDomain = Array.from(new Set((data || []).map((d) => d[xKey] as number))).sort(
    (a, b) => Number(a) - Number(b)
  );

  const margin = { top: 54, bottom: 40, left: 45, right: hoveredCircleWidth };
  const dynamicWidth = Math.max(
    Math.max(keys.length * 70 + margin.right, props.width - margin.left),
    keys.length * 100 + (keys.length - 1) * 24
  );
  const footerHeight = includeThumbnail ? 102 : 52;
  const dynamicHeight = props.height - footerHeight;

  const xMax = dynamicWidth - margin.right;
  const yMax = dynamicHeight - margin.top - margin.bottom;

  const xScale = scaleTime<number>({
    domain: [xDomain[0], xDomain[xDomain.length - 1]],
    range: [0, xMax]
  });

  const yScale = scaleLinear<number>({
    domain: [0, Math.max(...(data || []).map((d) => d[yKey]))],
    range: [yMax, 0]
  });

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
      voronoi<Data>({
        x: (d) => xScale(d[xKey]) ?? 0,
        y: (d) => yScale(d[yKey]) ?? 0,
        width: dynamicWidth - margin.right,
        height: dynamicHeight - margin.top - margin.bottom
      })(data),
    [dynamicWidth, dynamicHeight, xScale, yScale, xKey, yKey]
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
        tooltipLeft: (xScale(closest.data[xKey]) || 0) + containerBounds.left + hoveredCircleWidth,
        tooltipTop: (yScale(closest.data[yKey]) || 0) + containerBounds.top + margin.top,
        tooltipData: closest.data as TooltipData
      });
    }
  };

  const firstMeasurementLabel = measurementOptions?.find((it) => it.value === yKey)?.label;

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
              selectedKeys={[yKey as MenuKey]}
              options={measurementOptions}
              label={
                <DropdownLabel
                  label={
                    measurementOptions?.find(
                      (it) =>
                        it.value ===
                        model.modelData.visualizations[ChartType.LINE].columns.find(
                          (c) => c.axisAssignment === AxisAssignment.Y
                        ).propertyName
                    ).label
                  }
                />
              }
              onAction={(v) => {
                model.setVisualizations(ChartType.LINE, {
                  ...visualization,
                  columns: visualization.columns.map((column) => {
                    if (column.axisAssignment === AxisAssignment.Y) {
                      return {
                        propertyName: v as string,
                        axisAssignment: AxisAssignment.Y,
                        fromTableColumns: true,
                        name: null,
                        timeBucket: null
                      };
                    } else {
                      return column;
                    }
                  })
                });

                // onVisualizedMeasurementsChanged([v as string]);
              }}
            />
          ) : (
            <MetricsTagsPlaceholder count={1} />
          )}
        </div>
      }
      className='overflow-x-auto overflow-y-hidden'
      height={props.height}
      width={props.width}
      isLoading={isLoading}
      isEmpty={!data?.length}
      isEmptyFiltered={isEmptyFiltered}
      showPlaceholder={showPlaceholder}
    >
      {data?.length ? (
        <LineChartContext.Provider value={contextValue}>
          <div className={'flex w-full overflow-hidden'}>
            <div className={'relative -mr-2 z-0'}>
              <AxisHeader label={firstMeasurementLabel} top={margin.top} />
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
                  tickLabelProps={(v, i) => {
                    return {
                      className: tickLabelClassName,
                      textAnchor: i === 0 ? 'start' : i === xDomain.length - 1 ? 'end' : 'middle',
                      visibility: showPlaceholder ? 'hidden' : undefined
                    };
                  }}
                  tickValues={xDomain}
                  tickFormat={(v: any, i) => {
                    return dynamicWidth > xDomain.length * 70 || i % 2 === 0
                      ? timeFormat('%b %d')(v)
                      : '';
                  }}
                />

                <Group top={margin.top} left={8}>
                  {series.map((s, i) => {
                    return (
                      <LinePath
                        key={s.key + ':' + i}
                        curve={curveCatmullRom}
                        strokeWidth={2}
                        data={s.data}
                        color={colorScale(s.key)}
                        x={(d: SeriesDatum) => xScale(d.x) ?? 0}
                        y={(d: SeriesDatum) => yScale(d.y) ?? 0}
                      />
                    );
                  })}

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
                        cx={xScale(point[xKey])}
                        cy={yScale(point[yKey])}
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
                        width: (dynamicWidth - margin.right - 24 * (keys.length - 1)) / keys.length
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
                          onClick={includeThumbnail ? () => openData?.(firstValue) : undefined}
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
                                  : getAdBreakdownItemsCountLabel(
                                      firstValue as { countAdId: number }
                                    )}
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
          <ChartTooltip
            isOpen={tooltipOpen}
            position={{ x: tooltipLeft || 0, y: tooltipTop || 0 }}
            breakDown={tooltipData?.[loadedBreakdown]}
            adsCount={tooltipData?.countAdId}
            thumbnailUrl={includeThumbnail && tooltipData?.thumbnailUrl}
          >
            <div className={'flex items-center gap-x-1'}>
              <div className={'grow'}>Date</div>
              <div>{timeFormat('%b %d')(tooltipData?.[xKey])}</div>
            </div>
            <div className={'flex items-center gap-x-1'}>
              <div className={'grow'}>{firstMeasurementLabel}</div>
              <div>
                {tooltipData &&
                  getFieldLabel(
                    {
                      key: yKey,
                      value: tooltipData?.[yKey]
                    },
                    modelFields
                  )}
              </div>
            </div>
          </ChartTooltip>
        </LineChartContext.Provider>
      ) : null}
    </ChartLayout>
  );
}

export const getFieldLabel = (item: { key: string; value: any }, modelFields: ModelFields[]) => {
  const { key, value } = item;
  const format = modelFields?.filter((it) => it.propertyName === key)[0]?.renderFormat;

  return getFullMetricValueLabel(value, format);
};
