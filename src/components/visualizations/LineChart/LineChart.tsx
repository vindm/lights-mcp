'use client';
import React, { createContext, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { animated, useSpring } from 'react-spring';
import debounce from 'lodash/debounce';
import classNames from 'classnames';
import { scaleLinear, scaleOrdinal, scaleTime } from '@visx/scale';
import { useTooltip, useTooltipInPortal } from '@visx/tooltip';
import { localPoint } from '@visx/event';
import { AxisBottom, AxisLeft } from '@visx/axis';
import { timeFormat } from 'd3-time-format';
import { Group } from '@visx/group';
import { Text } from '@visx/text';
import { Bar, Circle, line } from '@visx/shape';
import { voronoi } from '@visx/voronoi';
import { AddSVGProps } from '@visx/shape/lib/types';
import { LinePathProps } from '@visx/shape/lib/shapes/LinePath';
import {
  getMeasurementOptions,
  MeasurementOption,
  ModelFields,
  useGetModelFields,
  useGetQueryResult
} from '#/src/api/datamodel';
import { objectHash } from '#/src/utils/objectHash';
import { abbrNum } from '#/src/utils/abbrNum';
import { AdBreakdownModel, ChartType } from '#/src/hooks/AdBreakdownModel';
import { COLORS, formatBreakdownLabel, formatValue } from '../utils';
import { ChartLayout } from '../ChartLayout';
import { LoadingScreen } from '../LoadingScreen';
import { Thumbnail } from '../Thumbnail';
import { ChartTooltip } from '../ChartTooltip';
import prepareDataForVisualization from '#/src/utils/prepareDataForVisualization';
import { DropdownLabel } from '#/src/components/Dropdown';
import { MetricsDropdown } from '#/src/components/metrics/MetricsDropdown';

const BarChartContext = createContext({
  data: [],
  breakdown: '',
  xBandwidth: 0,
  includeThumbnail: false,
  openData: (data: any) => {
    console.log(data);
  }
});

type LineChartProps = {
  model: AdBreakdownModel;
  modelFields: ModelFields[];
  measurementOptions?: MeasurementOption[];
  width: number;
  height: number;
  itemsSelected: {
    title: string;
    countAdId?: number;
  }[];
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
  const { model, itemsSelected, modelFields, measurementOptions } = props;
  const modelData = model.modelData;

  const { data: queryResult, isLoading } = useGetQueryResult(model, ChartType.LINE);

  // extract data for the three first keys
  const [[keys, breakdown, data], setData] = useState<[string[], string, any[]]>([
    [],
    modelData.breakdown,
    []
  ]);
  const [measurement, setMeasurement] = useState(modelData.vizMeasurements.LINE[0]);

  useEffect(() => {
    if (queryResult) {
      const allKeys = [
        ...new Set((queryResult.result || []).map((d) => d[modelData.breakdown]))
      ] as string[];
      const k = allKeys.filter((it) => itemsSelected.some((selected) => selected.title === it));

      const slicedResult = (queryResult.result || [])
        .filter((d) => k.includes(d[modelData.breakdown]))
        .map((d) => ({
          ...d,
          countAdId: itemsSelected.find((selected) => selected.title === d[modelData.breakdown])
            .countAdId
        }));

      setData([k, modelData.breakdown, prepareDataForVisualization(slicedResult)]);
      setMeasurement(modelData.vizMeasurements.LINE[0]);
    }
  }, [queryResult, itemsSelected]);

  const series = keys.map((k) => {
    const value = data.filter((d) => d[breakdown] === k)[0];
    const d = data
      .filter((d) => d[breakdown] === k)
      .map((d) => ({ x: d.dateStart, y: d[measurement] }));
    d.sort((a, b) => a.x - b.x);
    return { key: k, thumbnailUrl: value.thumbnailUrl, data: d };
  });

  const margin = { top: 40, bottom: model.includeThumbnail() ? 40 : 40, left: 60, right: 60 };
  const xMax = props.width - margin.left - margin.right;
  const yMax = props.height - margin.top - margin.bottom;

  const xDomain = Array.from(new Set((data || []).map((d) => d.dateStart))).sort((a, b) => a - b);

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

  const colorScale = scaleOrdinal<string, string>({
    domain: keys,
    range: COLORS
  });

  const firstMeasurementName =
    keys.length >= 0 ? (modelFields || []).find((it) => it.propertyName == measurement)?.name : '';

  const contextValue = {
    data: data,
    breakdown: breakdown,
    includeThumbnail: model.includeThumbnail(),
    openData: props.openData
  };

  function getLabel(item: { key: string; value?: any }) {
    const { key, value } = item;
    const format = (modelFields || []).filter((it) => it.propertyName === key)[0].renderFormat;

    if (value == null) {
      return 'None';
    }
    if (format == 'USD') {
      return '$' + abbrNum(value);
    } else {
      return abbrNum(value);
    }
  }

  const { tooltipData, tooltipLeft, tooltipTop, tooltipOpen, showTooltip, hideTooltip } =
    useTooltip() as UseTypedTooltipReturn;

  // If you don't want to use a Portal, simply replace `TooltipInPortal` below with
  // `Tooltip` or `TooltipWithBounds` and remove `containerRef`
  const { containerRef, TooltipInPortal, containerBounds } = useTooltipInPortal({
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
        width: props.width - margin.left - margin.right,
        height: props.height - margin.top - margin.bottom
      })(data),
    [props.width, props.height, xScale, yScale]
  );

  const handleMouseOver = (event: React.PointerEvent<SVGGElement>) => {
    const point = localPoint(event.target['ownerSVGElement'] as Element, event);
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
                model.setVizMeasurements('LINE', [v]);
              }}
            />
          )}
        </div>
      }
    >
      <div className='relative' style={{ minHeight: `${props.height}px` }}>
        <LoadingScreen height={props.height} queryResult={queryResult} />
        {data && (
          <BarChartContext.Provider value={contextValue}>
            <svg ref={containerRef} width={props.width} height={props.height}>
              <AxisLeft
                tickLineProps={{ stroke: '#ccc' }}
                stroke='#ccc'
                labelProps={{ fill: '#ccc' }}
                tickLabelProps={{ fill: '#6F6F6F', fontFamily: 'Inter, sans-serif' }}
                scale={yScale}
                top={margin.top}
                left={margin.left}
              />
              <Text
                x={margin.left}
                y={margin.top - 15}
                textAnchor='middle'
                verticalAnchor='end'
                className='text-gray-500 text-xs'
              >
                {firstMeasurementName}
              </Text>
              <AxisBottom
                scale={xScale}
                top={yMax + margin.top}
                left={margin.left}
                stroke='#ccc'
                tickLineProps={{ stroke: '#ccc' }}
                tickValues={xDomain}
                labelProps={{ fill: '#ccc' }}
                tickLabelProps={{ fill: '#6F6F6F', fontFamily: 'Inter, sans-serif' }}
                tickFormat={(v: any) => {
                  return timeFormat('%b %d')(new Date(v));
                }}
              />
              <Group top={margin.top} left={margin.left}>
                {series.map((s: any, i: number) => (
                  <LinePath
                    key={s.key + ':' + i}
                    stroke={colorScale(s.key)}
                    strokeWidth={2}
                    data={s.data}
                    x={(d: any) => {
                      return xScale(d.x) ?? 0;
                    }}
                    y={(d: any) => yScale(d.y) ?? 0}
                  />
                ))}
                {tooltipOpen && (
                  <circle
                    cx={xScale(tooltipData!.x!)}
                    cy={yScale(tooltipData!.y!)}
                    r={6}
                    stroke={tooltipData?.color}
                    strokeWidth={3}
                    fill='white'
                    /* styling props */
                  />
                )}

                {data.map((point, i) => {
                  const selected = objectHash(tooltipData) == objectHash(point);
                  return (
                    <Circle
                      key={`point-${point}-${i}`}
                      className='dot'
                      cx={xScale(point.dateStart)}
                      cy={yScale(point[measurement])}
                      r={selected ? 6 : 2}
                      fill={selected ? 'white' : colorScale(point[modelData.breakdown])}
                      stroke={colorScale(point[modelData.breakdown])}
                      strokeWidth={3}
                    />
                  );
                })}
              </Group>
              <Bar
                x={0}
                y={0}
                width={props.width}
                height={props.height}
                fill='transparent'
                rx={14}
                onPointerMove={handleMouseOver}
                onPointerLeave={hideTooltip}
              />
            </svg>
            <div className='flex gap-3 p-2 justify-center'>
              {keys.map((k) => {
                const firstValue = data.find((d) => d[breakdown] === k);
                return (
                  <div key={k}>
                    <div
                      className='border-2 border-solid relative rounded-md hover:opacity-60 cursor-pointer'
                      onClick={() => props.openData(firstValue)}
                      style={{ borderColor: colorScale(k) }}
                    >
                      {model.includeThumbnail() && (
                        <Thumbnail
                          width={48}
                          height={48}
                          className='m-px rounded-md w-12 h-12'
                          src={firstValue?.thumbnailUrl}
                        />
                      )}
                    </div>
                    {firstValue && model.includeThumbnail() && (
                      <div style={{ width: 56, height: 56 }} className='text-xs py-2 truncate'>
                        {firstValue[modelData.breakdown]}
                      </div>
                    )}
                    {firstValue && !model.includeThumbnail() && (
                      <div className='text-xs p-1'>
                        {formatBreakdownLabel(modelData.breakdown, firstValue[modelData.breakdown])}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </BarChartContext.Provider>
        )}
        <ChartTooltip
          isOpen={tooltipOpen}
          position={{ x: tooltipLeft || 0, y: tooltipTop || 0 }}
          title={tooltipData?.[modelData.breakdown]}
          adsCount={tooltipData?.countAdId}
          thumbnailUrl={model.includeThumbnail() && tooltipData?.thumbnailUrl}
        >
          <div className={'flex items-center gap-x-1'}>
            <div className={'grow'}>Date</div>
            <div>{timeFormat('%b %d')(new Date(tooltipData?.dateStart))}</div>
          </div>
          <div className={'flex items-center gap-x-1'}>
            <div className={'grow'}>{firstMeasurementName}</div>
            <div>
              {tooltipData && getLabel({ key: measurement, value: tooltipData?.[measurement] })}
            </div>
          </div>
        </ChartTooltip>
      </div>
    </ChartLayout>
  );
}

function LinePath<Datum>({
  children,
  data = [],
  x,
  y,
  fill = 'transparent',
  stroke = 'transparent',
  className,
  curve,
  innerRef,
  defined = () => true,
  ...restProps
}: AddSVGProps<LinePathProps<Datum>, SVGPathElement>) {
  const path = line<Datum>({ x, y, defined, curve });
  const dataPath = path(data);
  const lineRef = useRef<SVGPathElement>(null);
  const [lineLength, setLineLength] = useState<number>(0);
  const effectDependency = lineRef.current;
  useEffect(() => {
    if (lineRef.current) {
      setLineLength(lineRef.current.getTotalLength());
    }
  }, [effectDependency]);
  //if (children) return <>{children({ path })}</>;
  const previousD = useRef<string | null>('');
  // updating d in quick succession will ruin the animation because startD === endD.
  // debounce it slightly
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const setPreviousD = useCallback(
    debounce((dValue: string | null) => {
      previousD.current = dValue;
    }, 50),
    [] // create once
  );

  // react-spring cannot interpolate paths which have a differing number of points
  // flubber is the "best" at interpolating but assumes closed paths
  // d3-interpolate-path is better at interpolating extra/fewer points so we use that
  const [canStart, setStart] = useState(false);
  useEffect(() => {
    if (previousD.current != dataPath) {
      setPreviousD(dataPath);
      setStart(true);
    }
  }, [dataPath]);

  const { frame } = useSpring({
    from: { frame: 1 },
    to: { frame: canStart ? 0 : 1 }
  });

  return (
    <g>
      <path
        d={dataPath}
        key={dataPath}
        ref={lineRef}
        strokeWidth={2}
        strokeOpacity={0.8}
        strokeLinecap='round'
        fill='none'
      />
      {lineLength && (
        <animated.path
          ref={innerRef}
          key={dataPath + ':drawing'}
          className={classNames('visx-linepath', className)}
          d={dataPath}
          stroke={stroke}
          strokeOpacity={0.8}
          strokeDashoffset={frame.to((v) => v * lineLength)}
          strokeDasharray={lineLength}
          fill='none'
          // without this a datum surrounded by nulls will not be visible
          // https://github.com/d3/d3-shape#line_defined
          strokeLinecap='round'
          {...restProps}
        />
      )}
    </g>
  );
}
