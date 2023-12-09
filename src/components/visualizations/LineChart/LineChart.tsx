'use client';
import React, { useMemo } from 'react';
import { curveCatmullRom } from '@visx/curve';
import classNames from 'classnames';
import { scaleLinear, scaleTime } from '@visx/scale';
import { useTooltip, useTooltipInPortal } from '@visx/tooltip';
import { localPoint } from '@visx/event';
import { AxisBottom, AxisLeft } from '@visx/axis';
import { timeFormat } from 'd3-time-format';
import { Group } from '@visx/group';
import { Text } from '@visx/text';
import { Bar, Circle } from '@visx/shape';
import { voronoi } from '@visx/voronoi';
import { MeasurementOption, ModelFields } from '#/src/api/datamodel';
import { objectHash } from '#/src/utils/objectHash';
import { AdBreakdownModel, ChartType } from '#/src/hooks/AdBreakdownModel';
import { MetricsDropdown } from '#/src/components/metrics/MetricsDropdown';
import { DropdownLabel } from '#/src/components/Dropdown';
import { ItemVisualized, MeasurementVisualized } from '../types';
import { formatBreakdownLabel, lineColor } from '../utils';
import { useVisualizationQueryResult } from '../useVisualizationQueryResult';
import { ChartLayout } from '../ChartLayout';
import { LoadingScreen } from '../LoadingScreen';
import { Thumbnail } from '../Thumbnail';
import { ChartTooltip } from '../ChartTooltip';
import { getLineChartLabel } from './uitls';
import { LineChartContext } from './LineChartContext';
import { LinePath } from './LinePath';

type LineChartProps = {
  model: AdBreakdownModel;
  modelFields: ModelFields[];
  isModelUpdating: boolean;
  measurementOptions?: MeasurementOption[];
  width: number;
  height: number;
  disabled?: boolean;
  visualizedItems: ItemVisualized[];
  visualizedItemsColorScale: (key: string) => string;
  onVisualizedMeasurementsChanged: (items: MeasurementVisualized[]) => void;
  openData?: (data: any) => void;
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
    isModelUpdating,
    measurementOptions,
    visualizedItems,
    visualizedItemsColorScale,
    onVisualizedMeasurementsChanged
  } = props;

  const { result, isLoading, data, keys, measurements, loadedBreakdown, includeThumbnail } =
    useVisualizationQueryResult({
      type: ChartType.LINE,
      model,
      isModelUpdating,
      visualizedItems,
      getKeys: () => visualizedItems.map((selected) => selected.breakDown)
    });

  const measurement = measurements[0];
  const modelData = model.modelData;

  const series = keys.map((k) => {
    const value = data.filter((d) => d[loadedBreakdown] === k)[0];
    const d = data
      .filter((d) => d[loadedBreakdown] === k)
      .map((d) => ({ x: d.dateStart, y: d[measurement] }));
    d.sort((a, b) => a.x - b.x);
    return { key: k, thumbnailUrl: value?.thumbnailUrl, data: d };
  });

  const xDomain = Array.from(new Set((data || []).map((d) => d.dateStart))).sort((a, b) => a - b);

  const margin = { top: 40, bottom: includeThumbnail ? 40 : 40, left: 45, right: 45 };
  const dynamicWidth = Math.max(keys.length * 70 + margin.left + margin.right, props.width);
  const footerHeight = includeThumbnail ? 102 : 60;
  const dynamicHeight = props.height - footerHeight;

  const xMax = dynamicWidth - margin.left - margin.right;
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
        width: dynamicWidth - margin.left - margin.right,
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

    const closest = voronoiLayout.find(point.x - margin.left, point.y - margin.top, neighborRadius);

    if (closest) {
      showTooltip({
        tooltipLeft: (xScale(closest.data.dateStart) || 0) + containerBounds.left + margin.left,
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
          {measurementOptions && (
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
        <LoadingScreen
          height={props.height}
          queryResult={result}
          isLoading={isLoading}
          isInitialLoading={isLoading && !data?.length}
        />
        {data && (
          <LineChartContext.Provider value={contextValue}>
            <svg
              ref={containerRef}
              width={dynamicWidth}
              height={dynamicHeight}
              viewBox={`0 0 ${dynamicWidth} ${dynamicHeight}`}
            >
              <AxisLeft
                scale={yScale}
                top={margin.top}
                left={margin.left}
                stroke={lineColor}
                tickLineProps={{ stroke: lineColor }}
                tickLabelProps={{ fill: '#6F6F6F', fontFamily: 'Inter, sans-serif' }}
              />
              <Text
                x={margin.left}
                y={margin.top - 15}
                textAnchor='middle'
                verticalAnchor='end'
                className='text-gray-500 text-[10px] font-medium'
              >
                {firstMeasurementName}
              </Text>
              <AxisBottom
                scale={xScale}
                top={yMax + margin.top}
                left={margin.left}
                stroke={lineColor}
                tickLineProps={{ stroke: lineColor }}
                tickValues={xDomain}
                tickLabelProps={{ fill: '#6F6F6F', fontFamily: 'Inter, sans-serif' }}
                tickFormat={(v: any, i) => {
                  return dynamicWidth > xDomain.length * 40 || i % 2 === 0
                    ? timeFormat('%b %d')(new Date(v))
                    : '';
                }}
              />
              <Group top={margin.top} left={margin.left}>
                {series.map((s: any, i: number) => (
                  <LinePath
                    key={s.key + ':' + i}
                    curve={curveCatmullRom}
                    strokeWidth={2}
                    data={s.data}
                    color={visualizedItemsColorScale(s.key)}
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
                        `stroke-[3px] stroke-${visualizedItemsColorScale(point[loadedBreakdown])}`,
                        selected
                          ? 'fill-white'
                          : `fill-${visualizedItemsColorScale(point[loadedBreakdown])}`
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
              className='w-full flex flex-1 pb-2 justify-evenly'
              style={{ width: dynamicWidth, paddingLeft: margin.left, paddingRight: margin.right }}
            >
              {keys.map((k) => {
                const firstValue = data.find((d) => d[loadedBreakdown] === k);

                return (
                  <div
                    key={k}
                    style={{
                      width:
                        (dynamicWidth - margin.left - margin.right - 16 * (keys.length - 1)) /
                        keys.length
                    }}
                    className={
                      'flex flex-col justify-center items-center truncate justify-evenly cursor-pointer hover:opacity-80'
                    }
                    onClick={() => props.openData(firstValue)}
                  >
                    <div
                      className={classNames(
                        'inline-block relative rounded',
                        `border-[2px] border-solid border-${visualizedItemsColorScale(k)}`,
                        { 'w-full': !includeThumbnail }
                      )}
                    >
                      {includeThumbnail && (
                        <Thumbnail
                          width={48}
                          height={48}
                          className='m-px w-12 h-12 rounded'
                          src={firstValue?.thumbnailUrl}
                        />
                      )}
                    </div>
                    {firstValue && includeThumbnail && (
                      <div className={'truncate max-w-full'}>
                        <span className='text-xs py-1 truncate text-center font-sans font-medium'>
                          {firstValue[loadedBreakdown]}
                        </span>
                      </div>
                    )}
                    {firstValue && !includeThumbnail && (
                      <div className={'truncate max-w-full'}>
                        <span className='text-xs py-1 truncate text-center font-sans font-medium'>
                          {formatBreakdownLabel(loadedBreakdown, firstValue[loadedBreakdown])}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </LineChartContext.Provider>
        )}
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
                getLineChartLabel(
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
