import React, { useCallback, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { scaleBand, scaleLinear } from '@visx/scale';
import { AxisBottom, AxisLeft, AxisRight } from '@visx/axis';
import { Group } from '@visx/group';
import { Text } from '@visx/text';
import { abbrNum, MenuKey } from '#/packages/ui';
import type { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import type { ModelField } from '#/src/types/ModelField';
import { ChartType } from '#/src/types/ChartType';
import { getShortMetricValueLabel } from '#/src/components/metrics/utils';
import { MetricsTags, MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import type { MeasurementVisualized } from '../types';
import {
  axisLineClassName,
  placeholderColorScale,
  tickLabelClassName,
  tickLineClassName
} from '../utils';
import { useVisualizationQueryResult } from '../useVisualizationQueryResult';
import { ChartLayout } from '../ChartLayout';
import { AxisHeader } from '../AxisHeader';
import { BAR_METRICS_LIMIT, calculateDynamicWidth, calculateSpace } from './utils';
import { useBarsTooltip } from './useBarsTooltip';
import { usePlaceholder } from './usePlaceholder';
import { XTick } from './XTick';
import { MotionBar } from './MotionBar';
import AdvancedBarGroup from './AdvancedBarGroup';
import { BarChartContext } from './BarChartContext';
import { BarGroupTooltip } from './BarGroupTooltip';

type BarChartProps = {
  model: AdBreakdownModel;
  modelFields: ModelField[];
  isEmptyFiltered?: boolean;
  isModelUpdating?: boolean;
  width: number;
  height: number;
  countAdId?: number;
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
  disabled?: boolean;
  measurementOptions?: MetricsDropdownOption[];
  visualizedItemsColorScale: (key: string) => string;
  visualizedMeasurementsColorScale: (key: string) => string;
  onVisualizedMeasurementsChanged: (items: MeasurementVisualized[]) => void;
};

export default function BarChart(props: BarChartProps) {
  const {
    model,
    modelFields,
    isEmptyFiltered,
    isModelUpdating,
    measurementOptions,
    visualizedItemsColorScale,
    visualizedMeasurementsColorScale,
    onVisualizedMeasurementsChanged,
    countAdId,
    width,
    height
  } = props;

  const {
    isLoading,
    data: loadedData,
    visualization,
    loadedBreakdown,
    visualizedItems,
    includeThumbnail
  } = useVisualizationQueryResult({
    model,
    isModelUpdating
  });

  const xAxisColumn = visualization.columns.find(
    (column) => column.axisAssignment === AxisAssignment.X
  );
  const yAxisColumns = visualization.columns.filter(
    (column) => column.axisAssignment === AxisAssignment.Y
  );

  const xKey = xAxisColumn?.propertyName as string;
  const yKeys = yAxisColumns?.map((column) => column.propertyName as string);

  const placeholder = usePlaceholder({
    count: countAdId || visualizedItems?.length || 8,
    breakdown: xKey || loadedBreakdown,
    model
  });

  const showPlaceholder = isLoading && !isEmptyFiltered && !loadedData?.length;
  const data = showPlaceholder ? placeholder.data : loadedData;
  const keys = showPlaceholder ? placeholder.keys : yKeys;

  const colorScale = showPlaceholder ? placeholderColorScale : visualizedMeasurementsColorScale;
  const xColorScale = showPlaceholder ? placeholderColorScale : visualizedItemsColorScale;

  const firstMeasurementName =
    keys.length <= 2 ? modelFields.find((it) => it.propertyName == keys[0])?.name : '';
  const secondMeasurementName =
    keys.length == 2 ? modelFields.find((it) => it.propertyName == keys[1])?.name : '';

  const margin = {
    top: 54,
    bottom: includeThumbnail ? 110 : 52,
    left: firstMeasurementName ? 45 : 0,
    right: secondMeasurementName ? 45 : 0
  };

  const dynamicWidth = calculateDynamicWidth(data?.length, keys.length, width, margin);

  const xMax = dynamicWidth;
  const yMax = height - margin.top - margin.bottom;

  const xScale = scaleBand<string>({
    domain: (data || []).map((d) => d[xKey]),
    padding: 0.15,
    range: [0, xMax]
  });

  const xBandwidth = xScale.bandwidth();

  const space = calculateSpace(xBandwidth, keys.length);

  const x1Scale = scaleBand<string>({
    domain: keys,
    padding: 0.2,
    range: [space, xBandwidth - space]
  });

  const yScale = keys
    .map((k: string) => ({
      [k]: scaleLinear<number>({
        domain: [0, Math.max(...(data || []).map((d) => d[k]), 0.001)],
        range: [yMax, 0]
      })
    }))
    .reduce((acc: any, cur: any) => ({ ...acc, ...cur }), {});

  const axisTickFormat = (propertyName: string, value: any) => {
    const renderFormat = modelFields.find((it) => it.propertyName == propertyName)?.renderFormat;

    if (renderFormat == 'USD') {
      return '$' + abbrNum(value);
    } else {
      return abbrNum(value);
    }
  };

  const {
    containerRef,
    tooltipOpen,
    tooltipData,
    tooltipLeft,
    tooltipTop,
    hideTooltip,
    handleBarsPointerMove
  } = useBarsTooltip();

  const contextValue = {
    data,
    breakdown: xKey,
    xBandwidth,
    xColorScale,
    includeThumbnail,
    openData: props.openData,
    openMedia: props.openMedia
  };

  const selectedMeasurements = useMemo(
    () =>
      model.modelData.visualizations[ChartType.BAR].columns
        .filter((column) => column.axisAssignment === AxisAssignment.Y)
        .map((column) => column.propertyName),
    [model.modelData.visualizations[ChartType.BAR].columns]
  );

  const handleMeasurementsChange = useCallback(
    (v: MenuKey[]) => {
      console.log(v);
      model.setVisualizations(ChartType.BAR, {
        ...visualization,
        columns: [
          xAxisColumn as AdBreakdownSpecsColumn,
          ...v.map((propertyName) => {
            return {
              propertyName: propertyName as string,
              axisAssignment: AxisAssignment.Y,
              fromTableColumns: true,
              name: null,
              timeBucket: null
            };
          })
        ]
      });
    },
    [xAxisColumn, visualization]
  );

  return (
    <ChartLayout
      model={model}
      selectedChartType={ChartType.BAR}
      chartOptions={
        measurementOptions ? (
          <MetricsTags
            className='flex-1'
            value={selectedMeasurements}
            options={measurementOptions}
            disabled={props.disabled}
            limit={BAR_METRICS_LIMIT}
            colorScale={colorScale}
            onChange={handleMeasurementsChange}
          />
        ) : (
          <MetricsTagsPlaceholder />
        )
      }
      className='flex overflow-x-hidden overflow-y-hidden'
      height={height}
      width={props.width}
      isLoading={isLoading}
      isEmpty={!data?.length}
      isEmptyFiltered={isEmptyFiltered}
      showPlaceholder={showPlaceholder}
    >
      {data?.length ? (
        <BarChartContext.Provider value={contextValue}>
          <div className={'flex w-full overflow-hidden'}>
            {[1, 2].includes(keys.length) && (
              <div className={'relative'}>
                <AxisHeader label={firstMeasurementName} top={margin.top} side={'left'} />
                <svg
                  className={'sticky left-0 shrink-0'}
                  width={margin.left}
                  height={height}
                  viewBox={`0 0 ${margin.left} ${height}`}
                >
                  <AxisLeft
                    scale={yScale[keys[0]]}
                    top={margin.top}
                    left={margin.left}
                    axisLineClassName={axisLineClassName}
                    tickLineProps={{ className: tickLineClassName }}
                    tickLabelProps={{ className: tickLabelClassName }}
                    tickFormat={(v) => axisTickFormat(keys[0], v)}
                  />
                </svg>
              </div>
            )}
            <div className={'overflow-x-auto'}>
              <svg
                ref={containerRef}
                width={dynamicWidth}
                height={height}
                viewBox={`0 0 ${dynamicWidth} ${height}`}
              >
                <AxisBottom
                  left={0}
                  top={yMax + margin.top}
                  scale={xScale}
                  numTicks={data.length}
                  axisLineClassName={axisLineClassName}
                  tickLineProps={{ className: tickLineClassName }}
                  tickLabelProps={{ className: tickLabelClassName }}
                  tickComponent={(props) => <XTick {...props} />}
                />
                <Group top={margin.top} left={0}>
                  <AdvancedBarGroup
                    data={data}
                    keys={keys}
                    height={yMax}
                    x0={(d) => d[xKey]}
                    x0Scale={xScale}
                    x1Scale={x1Scale}
                    yScale={yScale}
                    color={colorScale}
                  >
                    {(barGroups) =>
                      barGroups.map((barGroup, barGroupIndex) => {
                        const onMouseMove = (e: React.PointerEvent<SVGGElement>) => {
                          if (showPlaceholder) {
                            return;
                          }

                          handleBarsPointerMove(e, {
                            barGroup,
                            adsCount: data[barGroupIndex].countAdId,
                            breakDown: data[barGroupIndex][xKey],
                            thumbnailUrl: data[barGroupIndex].thumbnailUrl
                          });
                        };

                        return (
                          <Group
                            key={`bar-group-${barGroup.index}-${xKey}`}
                            className={'fill-white cursor-pointer'}
                            left={barGroup.x0}
                            pointerEvents={'bounding-box'}
                            onPointerMove={onMouseMove}
                            onPointerLeave={hideTooltip}
                            onClick={() => props.openData?.(data[barGroupIndex])}
                          >
                            <AnimatePresence>
                              {barGroup.bars.map((bar, barIndex) => {
                                const index = barGroupIndex * keys.length + barIndex;

                                return (
                                  <MotionBar
                                    key={`bar-group-${barGroupIndex}-${barIndex}`}
                                    x={bar.x}
                                    y={bar.y}
                                    yMax={yMax}
                                    index={index}
                                    color={bar.color}
                                    className={showPlaceholder ? `animate-pulse` : ``}
                                    width={bar.width}
                                    height={bar.height}
                                    radius={16}
                                  />
                                );
                              })}
                            </AnimatePresence>
                            {showPlaceholder
                              ? null
                              : barGroup.bars.map((bar) => (
                                  <Text
                                    key={`bar-group-${barGroup.index}-${barGroup.x0}-${bar.key}-b`}
                                    x={bar.x + bar.width / 2}
                                    y={bar.y}
                                    className={
                                      'fill-gray-500 stroke-white stroke-2 text-xs font-sans font-medium'
                                    }
                                    paintOrder={'stroke'}
                                    dy={'-.5em'}
                                    width={bar.width}
                                    textAnchor='middle'
                                  >
                                    {getFieldLabel(bar, modelFields)}
                                  </Text>
                                ))}
                          </Group>
                        );
                      })
                    }
                  </AdvancedBarGroup>
                </Group>
              </svg>
            </div>

            {keys.length == 2 && (
              <div className={'relative'}>
                <AxisHeader label={secondMeasurementName} top={margin.top} side={'right'} />
                <svg
                  className={'sticky right-0 shrink-0'}
                  width={margin.right}
                  height={height}
                  viewBox={`0 0 ${margin.right} ${height}`}
                >
                  <AxisRight
                    top={margin.top}
                    left={0}
                    scale={yScale[keys[1]]}
                    axisLineClassName={axisLineClassName}
                    tickLineProps={{ className: tickLineClassName }}
                    tickLabelProps={{ className: tickLabelClassName }}
                    tickFormat={(v) => axisTickFormat(keys[1], v)}
                  />
                </svg>
              </div>
            )}
          </div>
          <BarGroupTooltip
            colorScale={colorScale}
            isOpen={tooltipOpen}
            includeThumbnail={includeThumbnail}
            tooltipData={tooltipData}
            position={{ x: tooltipLeft, y: tooltipTop }}
            modelFields={modelFields}
          />
        </BarChartContext.Provider>
      ) : null}
    </ChartLayout>
  );
}

export const getFieldLabel = (item: any, modelFields: ModelField[]) => {
  const { key, value } = item;
  const format = modelFields?.filter((it) => it.propertyName === key)[0]?.renderFormat;

  return getShortMetricValueLabel(value, format);
};
