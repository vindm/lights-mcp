import React, { useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { scaleBand, scaleLinear } from '@visx/scale';
import { AxisBottom, AxisLeft, AxisRight } from '@visx/axis';
import { Group } from '@visx/group';
import { Text } from '@visx/text';
import { MeasurementOption, ModelFields } from '#/src/api/datamodel';
import { abbrNum } from '#/src/utils/abbrNum';
import { AdBreakdownModel, ChartType } from '#/src/hooks/AdBreakdownModel';
import MetricsTags from '#/src/components/metrics/MetricsTags';
import { ItemVisualized, MeasurementVisualized } from '../types';
import { axisLineClassName, tickLabelClassName, tickLineClassName } from '../utils';
import { useVisualizationQueryResult } from '../useVisualizationQueryResult';
import { ChartLayout } from '../ChartLayout';
import { LoadingScreen } from '../LoadingScreen';
import { BAR_METRICS_LIMIT, getLabelForBar } from './utils';
import { useBarsTooltip } from './useBarsTooltip';
import { MotionBar } from './MotionBar';
import AdvancedBarGroup from './AdvancedBarGroup';
import { BarChartContext } from './BarChartContext';
import { BarGroupTooltip } from './BarGroupTooltip';
import { XTick } from './XTick';
import { Skeleton } from '#/src/components/Skeleton/Skeleton';
import { AxisHeader } from '#/src/components/visualizations/AxisHeader';
import { FieldQuery } from '#/src/types/FieldQuery';
import { Breakdown } from '#/src/types/Breakdown';

type BarChartProps = {
  model: AdBreakdownModel;
  modelFields: ModelFields[];
  isModelUpdating: boolean;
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
    isReportLoading,
    measurementOptions,
    visualizedItems,
    visualizedItemsColorScale,
    visualizedMeasurementsColorScale,
    onVisualizedMeasurementsChanged,
    countAdId = 8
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

  const showPlaceholder = !loadedData?.length;

  const keys = showPlaceholder ? ['key-1', 'key-2'] : loadedKeys;

  const placeholderData = useMemo(() => {
    const length = countAdId || visualizedItems.length;
    return new Array(countAdId || visualizedItems.length).fill('').map((_, i) => ({
      [loadedBreakdown]: 'placeholder' + i,
      ...keys.reduce(
        (acc, key, j) => ({
          ...acc,
          [key]: length - ((length + 3) % (i + 3)) - j
        }),
        {}
      )
    }));
  }, [keys, countAdId, visualizedItems]);

  const data = showPlaceholder ? placeholderData : loadedData;

  const colorScale = showPlaceholder ? () => 'black/10' : visualizedMeasurementsColorScale;
  const xColorScale = showPlaceholder ? () => 'black/10' : visualizedItemsColorScale;

  const firstMeasurementName =
    keys.length <= 2 ? modelFields.find((it) => it.propertyName == keys[0])?.name : '';
  const secondMeasurementName =
    keys.length == 2 ? modelFields.find((it) => it.propertyName == keys[1])?.name : '';

  const margin = {
    top: firstMeasurementName && secondMeasurementName ? 54 : 40,
    bottom: includeThumbnail ? 110 : 50,
    left: firstMeasurementName ? 45 : 0,
    right: secondMeasurementName ? 45 : 0
  };

  function calculateDynamicWidth() {
    const itemSize = (data || []).length;

    return Math.max(100 * itemSize + (itemSize - 1) * 24, props.width - margin.left - margin.right);
  }
  const dynamicWidth = calculateDynamicWidth();

  const xMax = dynamicWidth;
  const yMax = props.height - margin.top - margin.bottom;

  const xScale = scaleBand<string>({
    domain: (data || []).map((d) => d[loadedBreakdown]),
    padding: 0.2,
    range: [0, xMax]
  });

  const space = Math.max((xScale.bandwidth() - 80 * keys.length) / 2, 0);

  const x1Scale = scaleBand<string>({
    domain: keys,
    padding: 0.2,
    range: [space, xScale.bandwidth() - space]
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
    xBandwidth: xScale.bandwidth(),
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
          <div className={'flex flex-1 gap-x-2'}>
            <Skeleton size={'sm'} width={'96px'} />
            <Skeleton size={'sm'} width={'96px'} />
            <Skeleton size={'sm'} width={'96px'} />
          </div>
        )
      }
    >
      <div
        className='relative overflow-x-hidden'
        style={{
          height: `${props.height}px`
        }}
      >
        <LoadingScreen
          isLoading={isLoading && !showPlaceholder}
          isInitialLoading={isLoading && !data?.length}
        />

        {data && (
          <BarChartContext.Provider value={contextValue}>
            <div className={'flex w-full overflow-hidden'}>
              {[1, 2].includes(keys.length) && (
                <div className={'relative'}>
                  <AxisHeader label={firstMeasurementName} top={margin.top} />
                  <svg
                    className={'sticky left-0 shrink-0'}
                    width={margin.left}
                    height={props.height}
                    viewBox={`0 0 ${margin.left} ${props.height}`}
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
                  height={props.height}
                  viewBox={`0 0 ${dynamicWidth} ${props.height}`}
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
                                : barGroup.bars.map((bar) => (
                                    <Text
                                      key={`bar-group-${barGroup.index}-${barGroup.x0}-${bar.key}-b`}
                                      x={bar.x + bar.width / 2}
                                      y={bar.y}
                                      className={'fill-gray-600 stroke-white stroke-2 text-xs'}
                                      paintOrder={'stroke'}
                                      dy={'-.5em'}
                                      width={bar.width}
                                      textAnchor='middle'
                                    >
                                      {getLabelForBar(bar, modelFields)}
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
                  <AxisHeader label={secondMeasurementName} top={margin.top} />
                  <svg
                    className={'sticky right-0 shrink-0'}
                    width={margin.right}
                    height={props.height}
                    viewBox={`0 0 ${margin.right} ${props.height}`}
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
