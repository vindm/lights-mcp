'use client';
import { AxisBottom, AxisLeft } from '@visx/axis';
import { curveCatmullRom } from '@visx/curve';
import { localPoint } from '@visx/event';
import { Group } from '@visx/group';
import { scaleLinear, scaleTime } from '@visx/scale';
import { Bar, Circle } from '@visx/shape';
import { useTooltip, useTooltipInPortal } from '@visx/tooltip';
import { voronoi } from '@visx/voronoi';
import { format } from 'date-fns';
import React, { useMemo } from 'react';
import { Skeleton, classNames, objectHash } from '#/packages/ui';
import { getAdBreakdownItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { getFullMetricValueLabel, getShortMetricValueLabel } from '#/src/components/metrics/utils';
import type { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import type { ModelField } from '#/src/types/ModelField';
import { TimeBucketSelect } from './/TimeBucketSelect';
import { LineChartContext } from './LineChartContext';
import { LinePath } from './LinePath';
import { MeasurementSelect } from './MeasurementSelect';
import type { Data, Series, SeriesDatum, TooltipData, UseTypedTooltipReturn } from './types';
import { usePlaceholder } from './usePlaceholder';
import { Thumbnail } from '../../Thumbnail';
import { AxisHeader } from '../AxisHeader';
import { ChartLayout } from '../ChartLayout';
import { ChartTooltip } from '../ChartTooltip';
import { useRowsColorScale } from '../useColorScale';
import { useVisualizationQueryResult } from '../useVisualizationQueryResult';
import {
  axisLineClassName,
  formatBreakdownLabel,
  placeholderColorScale,
  tickLabelClassName,
  tickLineClassName
} from '../utils';

type LineChartProps = {
  id: string;
  model: AdBreakdownModel;
  modelFields?: ModelField[];
  measurementOptions?: MetricsDropdownOption[];
  countAdId?: number;
  width: number;
  height: number;
  disabled?: boolean;
  openData?: (data: any) => void;
  openMedia?: (data: any) => void;
};

const hoveredCircleWidth = 16;
const tickWidth = 70;

export const LineChart = (props: LineChartProps) => {
  const {
    model,
    modelFields,
    measurementOptions,
    openMedia,
    openData,
    countAdId,
    disabled,
    isError: isDataError,
    isLoading: isDataLoading
  } = props;

  const {
    isLoading,
    data: loadedData,
    keys: loadedKeys,
    loadedBreakdown,
    includeThumbnail,
    xAxisColumns,
    yAxisColumns,
    seriesAxisColumns,
    visualization,
    selectedRows,
    selectedColumns,
    setSelectedColumns
  } = useVisualizationQueryResult({
    model,
    disabled,
    getKeys: ({ selectedRows }) => selectedRows || []
  });

  const xKey = xAxisColumns?.[0] || loadedBreakdown;
  const yKey = yAxisColumns?.[0] as string;
  const seriesKey = seriesAxisColumns?.[0] as string;

  const selectedRowColorScale = useRowsColorScale({
    rows: selectedRows,
    visualization: ChartType.LINE
  });

  const placeholder = usePlaceholder({
    count: countAdId || selectedRows?.length || 8,
    breakdown: loadedBreakdown,
    model
  });

  const isEmptyFiltered =
    !isLoading &&
    !isDataLoading &&
    !loadedData?.length &&
    model.modelData.config.filters?.length > 0;
  const showPlaceholder = isLoading && !isEmptyFiltered && !loadedData?.length;
  const keys = (showPlaceholder ? placeholder.keys : loadedKeys) as string[];
  const data: Data[] = (showPlaceholder ? placeholder.data : loadedData).map((item: Data) => ({
    ...item,
    [xKey]: new Date(item[xKey]).getTime()
  }));

  const colorScale = showPlaceholder ? placeholderColorScale : selectedRowColorScale;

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
    Math.max(keys.length * tickWidth + margin.right, props.width - margin.left),
    keys.length * 100 + (keys.length - 1) * 24
  );
  const footerHeight = includeThumbnail ? 102 : 65;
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

  const { containerRef, containerBounds } = useTooltipInPortal({
    detectBounds: true,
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

  const firstMeasurementLabel = useMemo(
    () => measurementOptions?.find((it) => it.value === yKey)?.label || '',
    [measurementOptions, yKey]
  );

  const seriesColumn = visualization.columns.find(
    (column) => column.propertyName === xKey
  ) as AdBreakdownSpecsColumn;

  return (
    <ChartLayout
      model={model}
      selectedChartType={ChartType.LINE}
      chartOptions={
        <div className={'flex flex-1 items-center justify-start gap-x-2'}>
          <MeasurementSelect
            selectedColumns={selectedColumns}
            setSelectedColumns={setSelectedColumns}
            options={measurementOptions}
            // disabled={props.disabled}
          />
          <TimeBucketSelect model={model} seriesColumn={seriesColumn} />
        </div>
      }
      className='overflow-x-auto overflow-y-hidden'
      height={props.height}
      width={props.width}
      isLoading={isLoading}
      isDataLoading={isDataLoading}
      isDataError={isDataError}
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
                  tickFormat={(v) => axisTickFormat(yKey, v, modelFields)}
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
                  tickFormat={(v: any, i) => {
                    if (
                      dynamicWidth > xDomain.length * tickWidth ||
                      i % Math.ceil(tickWidth / (dynamicWidth / xDomain.length)) === 0
                    ) {
                      return format(v, 'MMM d');
                    }

                    return '';
                  }}
                />

                <Group top={margin.top} left={8}>
                  {series.map((s, i) => (
                    <LinePath
                      key={s.key + ':' + i}
                      curve={curveCatmullRom}
                      strokeWidth={2}
                      data={s.data}
                      color={colorScale(s.key)}
                      x={(d: SeriesDatum) => xScale(d.x) ?? 0}
                      y={(d: SeriesDatum) => yScale(d.y) ?? 0}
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
                className='w-full flex flex-1 justify-evenly gap-x-2'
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
                        'flex flex-col flex-1 justify-center items-center truncate justify-center',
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
            thumbnailUrl={tooltipData?.thumbnailUrl}
            includeThumbnail={includeThumbnail}
          >
            <div className={'flex items-center gap-x-1'}>
              <div className={'grow'}>Date</div>
              <div>{tooltipData?.[xKey] && format(tooltipData?.[xKey], 'MMM d')}</div>
            </div>
            <div className={'flex items-center gap-x-1'}>
              <div className={'grow'}>{firstMeasurementLabel}</div>
              <div>
                {tooltipData &&
                  modelFields &&
                  getFieldLabel(yKey, tooltipData?.[yKey], modelFields)}
              </div>
            </div>
          </ChartTooltip>
        </LineChartContext.Provider>
      ) : null}
    </ChartLayout>
  );
};

export const getFieldLabel = (propertyName: string, value: any, modelFields: ModelField[]) => {
  const format = modelFields?.find((it) => it.propertyName === propertyName)?.renderFormat;

  return getFullMetricValueLabel(value, format);
};

const axisTickFormat = (propertyName: string, value: any, modelFields?: ModelField[]) => {
  const renderFormat = modelFields?.find((it) => it.propertyName == propertyName)?.renderFormat;

  return getShortMetricValueLabel(value, renderFormat);
};
