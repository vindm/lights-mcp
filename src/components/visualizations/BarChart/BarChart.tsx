import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { scaleBand, scaleLinear } from '@visx/scale';
import { AxisBottom, AxisLeft, AxisRight } from '@visx/axis';
import { Group } from '@visx/group';
import { Text } from '@visx/text';
import { abbrNum } from '#/packages/ui';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import type { ModelField } from '#/src/types/ModelField';
import { ChartType } from '#/src/types/ChartType';
import { Breakdown } from '#/src/types/Breakdown';
import { getShortMetricValueLabel } from '#/src/components/metrics/utils';
import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import {
  axisLineClassName,
  placeholderColorScale,
  tickLabelClassName,
  tickLineClassName
} from '../utils';
import { useVisualizationQueryResult } from '../useVisualizationQueryResult';
import { ChartLayout } from '../ChartLayout';
import { AxisHeader } from '../AxisHeader';
import { calculateDynamicWidth, calculateSpace } from './utils';
import { useBarsTooltip } from './useBarsTooltip';
import { usePlaceholder } from './usePlaceholder';
import { XTick } from './XTick';
import { MotionBar } from './MotionBar';
import AdvancedBarGroup from './AdvancedBarGroup';
import { BarChartContext } from './BarChartContext';
import { BarGroupTooltip } from './BarGroupTooltip';
import { MeasurementsSelect } from './MeasurementsSelect';
import {
  useColumnsColorScale,
  useRowsColorScale
} from '#/src/components/visualizations/useColorScale';

type BarChartProps = {
  model: AdBreakdownModel;
  modelFields?: ModelField[];
  width: number;
  height: number;
  countAdId?: number;
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
  disabled?: boolean;
  measurementOptions?: MetricsDropdownOption[];
};

export const BarChart = (props: BarChartProps) => {
  const { model, modelFields, measurementOptions, countAdId, width, height, disabled } = props;

  const {
    isLoading,
    data: loadedData,
    visualization,
    loadedBreakdown,
    selectedRows,
    selectedColumns,
    includeThumbnail
  } = useVisualizationQueryResult({
    model,
    disabled
  });

  const selectedRowColorScale = useRowsColorScale({
    rows: selectedRows,
    visualization: ChartType.BAR
  });
  const selectedColumnColorScale = useColumnsColorScale({
    columns: selectedColumns,
    visualization: ChartType.BAR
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
    count: countAdId || selectedRows?.length || 8,
    breakdown: (xKey || loadedBreakdown) as Breakdown,
    model
  });

  const isEmptyFiltered =
    !isLoading && !loadedData?.length && model.modelData.config.filters?.length > 0;
  const showPlaceholder = isLoading && !isEmptyFiltered && !loadedData?.length;
  const data = (showPlaceholder ? placeholder.data : loadedData) as Record<string, any>[];
  const keys = (showPlaceholder ? placeholder.keys : yKeys).filter((key) => {
    return !modelFields || modelFields.some((field) => field.propertyName === key);
  });

  const colorScale = showPlaceholder ? placeholderColorScale : selectedColumnColorScale;
  const xColorScale = showPlaceholder ? placeholderColorScale : selectedRowColorScale;

  const firstMeasurementName =
    (keys.length <= 2 && modelFields?.find((it) => it.propertyName == keys[0])?.name) || '';
  const secondMeasurementName =
    (keys.length == 2 && modelFields?.find((it) => it.propertyName == keys[1])?.name) || '';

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
    domain: (data || []).map((d) => d[xKey] || 'None'),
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
    .map((k: string) => {
      const values = (data || []).map((d) => d[k] || 0);

      return {
        [k]: scaleLinear<number>({
          domain: [0, values.every((val) => !val) ? 1 : Math.max(...values, 0.001)],
          range: [yMax, 0]
        })
      };
    })
    .reduce((acc: any, cur: any) => ({ ...acc, ...cur }), {});

  const axisTickFormat = (propertyName: string, value: any) => {
    const renderFormat = modelFields?.find((it) => it.propertyName == propertyName)?.renderFormat;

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
    breakdown: xKey as Breakdown,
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
        <MeasurementsSelect
          model={model}
          visualization={visualization}
          options={measurementOptions}
          disabled={props.disabled}
          colorScale={colorScale}
        />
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
            <div className={'overflow-x-auto overflow-y-hidden'}>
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
};

export const getFieldLabel = (item: any, modelFields?: ModelField[]) => {
  const { key, value } = item;
  const format = modelFields?.filter((it) => it.propertyName === key)[0]?.renderFormat;

  return getShortMetricValueLabel(value, format);
};
