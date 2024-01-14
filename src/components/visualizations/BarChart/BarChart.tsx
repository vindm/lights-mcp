import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { scaleBand, scaleLinear } from '@visx/scale';
import { AxisBottom, AxisLeft, AxisRight } from '@visx/axis';
import { Group } from '@visx/group';
import { Text } from '@visx/text';
import { abbrNum, LoaderOverlay } from '#/packages/ui';
import { MeasurementOption, ModelFields } from '#/src/api/datamodel';
import { AdBreakdownModel } from '#/src/hooks/AdBreakdownModel';
import MetricsTags, { MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import { ItemVisualized, MeasurementVisualized } from '../types';
import {
  axisLineClassName,
  placeholderColorScale,
  tickLabelClassName,
  tickLineClassName
} from '../utils';
import { useVisualizationQueryResult } from '../useVisualizationQueryResult';
import { ChartLayout } from '../ChartLayout';
import { BAR_METRICS_LIMIT, calculateDynamicWidth, calculateSpace } from './utils';
import { useBarsTooltip } from './useBarsTooltip';
import { MotionBar } from './MotionBar';
import AdvancedBarGroup from './AdvancedBarGroup';
import { BarChartContext } from './BarChartContext';
import { BarGroupTooltip } from './BarGroupTooltip';
import { XTick } from './XTick';
import { AxisHeader } from '#/src/components/visualizations/AxisHeader';
import { ChartType } from '#/src/types/ChartType';
import { usePlaceholder } from '#/src/components/visualizations/BarChart/usePlaceholder';
import { FORMAT, getShortMetricValueLabel } from '#/src/components/metrics/utils';

type BarChartProps = {
  model: AdBreakdownModel;
  modelFields: ModelFields[];
  isModelUpdating?: boolean;
  width: number;
  height: number;
  countAdId?: number;
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
  disabled?: boolean;
  measurementOptions?: MeasurementOption[];
  visualizedItems: ItemVisualized[];
  visualizedItemsColorScale: (key: string) => string;
  visualizedMeasurementsColorScale: (key: string) => string;
  onVisualizedMeasurementsChanged: (items: MeasurementVisualized[]) => void;
};

export default function BarChart(props: BarChartProps) {
  const {
    model,
    modelFields,
    isModelUpdating,
    measurementOptions,
    visualizedItems,
    visualizedItemsColorScale,
    visualizedMeasurementsColorScale,
    onVisualizedMeasurementsChanged,
    countAdId,
    width,
    height
  } = props;

  const modelData = model.modelData;

  const {
    isLoading,
    keys: loadedKeys,
    data: loadedData,
    loadedBreakdown,
    includeThumbnail
  } = useVisualizationQueryResult({
    type: ChartType.BAR,
    model,
    isModelUpdating,
    visualizedItems
  });

  const placeholder = usePlaceholder({
    count: countAdId || visualizedItems.length || 8,
    breakdown: loadedBreakdown,
    model
  });

  const showPlaceholder = isLoading && !loadedData?.length;
  const keys = showPlaceholder ? placeholder.keys : loadedKeys;
  const data = showPlaceholder ? placeholder.data : loadedData;

  const colorScale = showPlaceholder ? placeholderColorScale : visualizedMeasurementsColorScale;
  const xColorScale = showPlaceholder ? placeholderColorScale : visualizedItemsColorScale;

  const firstMeasurementName =
    keys.length <= 2 ? modelFields.find((it) => it.propertyName == keys[0])?.name : '';
  const secondMeasurementName =
    keys.length == 2 ? modelFields.find((it) => it.propertyName == keys[1])?.name : '';

  const margin = {
    top: firstMeasurementName && secondMeasurementName ? 54 : 40,
    bottom: includeThumbnail ? 110 : 52,
    left: firstMeasurementName ? 45 : 0,
    right: secondMeasurementName ? 45 : 0
  };

  const dynamicWidth = calculateDynamicWidth(data?.length, keys.length, width, margin);

  const xMax = dynamicWidth;
  const yMax = height - margin.top - margin.bottom;

  const xScale = scaleBand<string>({
    domain: (data || []).map((d) => d[loadedBreakdown]),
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
    .map((k) => ({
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
    breakdown: loadedBreakdown,
    xBandwidth,
    xColorScale,
    includeThumbnail,
    openData: props.openData,
    openMedia: props.openMedia
  };

  return (
    <ChartLayout
      model={model}
      selectedChartType={ChartType.BAR}
      chartOptions={
        measurementOptions ? (
          <MetricsTags
            className='flex-1'
            value={modelData.vizMeasurements?.BAR}
            options={measurementOptions}
            disabled={props.disabled}
            limit={BAR_METRICS_LIMIT}
            colorScale={colorScale}
            onChange={onVisualizedMeasurementsChanged}
          />
        ) : (
          <MetricsTagsPlaceholder />
        )
      }
    >
      <div
        className='relative overflow-x-hidden'
        style={{
          height: `${height}px`
        }}
      >
        <LoaderOverlay
          isLoading={isLoading && !showPlaceholder}
          isInitialLoading={isLoading && !data?.length}
        />

        {data && (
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
                      x0={(d) => d[loadedBreakdown]}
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
                              breakDown: data[barGroupIndex][loadedBreakdown],
                              thumbnailUrl: data[barGroupIndex].thumbnailUrl
                            });
                          };

                          return (
                            <Group
                              key={`bar-group-${barGroup.index}-${loadedBreakdown}`}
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
                                : barGroup.bars.map((bar) => {
                                    const { key, value } = bar;
                                    const format = modelFields.filter(
                                      (it) => it.propertyName === key
                                    )[0]?.renderFormat as FORMAT;

                                    return (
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
                                        {getShortMetricValueLabel(value, format)}
                                      </Text>
                                    );
                                  })}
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
        )}
      </div>
    </ChartLayout>
  );
}

const getFieldLabel = (bar, modelFields) => {
  const { key, value } = bar;
  const format = modelFields?.filter((it) => it.propertyName === key)[0]?.renderFormat;

  return getShortMetricValueLabel(value, format);
};
