import { AxisBottom, AxisLeft, AxisRight } from '@visx/axis';
import { Group } from '@visx/group';
import { scaleBand, scaleLinear } from '@visx/scale';
import { Text } from '@visx/text';
import { AnimatePresence } from 'framer-motion';
import React from 'react';
import { abbrNum } from '#/packages/ui';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { getShortMetricValueLabel } from '#/src/components/metrics/utils';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import type { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import type { ModelField } from '#/src/types/ModelField';
import AdvancedBarGroup from './AdvancedBarGroup';
import { BarChartContext } from './BarChartContext';
import { BarGroupTooltip } from './BarGroupTooltip';
import { MeasurementsSelect } from './MeasurementsSelect';
import { MotionBar } from './MotionBar';
import { useBarsTooltip } from './useBarsTooltip';
import { usePlaceholder } from './usePlaceholder';
import { BAR_METRICS_LIMIT, calculateDynamicWidth, calculateSpace } from './utils';
import { XTick } from './XTick';
import { AxisHeader } from '../AxisHeader';
import { ChartLayout } from '../ChartLayout';
import { useColumnsColorScale, useRowsColorScale } from '../useColorScale';
import { useVisualizationQueryResult } from '../useVisualizationQueryResult';
import {
  axisLineClassName,
  placeholderColorScale,
  tickLabelClassName,
  tickLineClassName
} from '../utils';

type BarChartProps = {
  model: AdBreakdownModel;
  modelFields?: ModelField[];
  measurementOptions?: MetricsDropdownOption[];
  isError?: boolean;
  isLoading?: boolean;
  width: number;
  height: number;
  countAdId?: number;
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
  disabled?: boolean;
};

export const BarChart = (props: BarChartProps) => {
  const {
    model,
    modelFields,
    measurementOptions,
    countAdId,
    width,
    height,
    disabled,
    isError: isDataError,
    isLoading: isDataLoading,
    openData,
    openMedia
  } = props;

  const {
    isLoading,
    data,
    loadedBreakdown,
    includeThumbnail,
    xAxisColumns,
    yAxisColumns,
    selectedRows,
    selectedColumns,
    setSelectedColumns
  } = useVisualizationQueryResult({
    model,
    disabled
  });

  return (
    <BarChartComponent
      width={width}
      height={height}
      disabled={disabled}
      model={model}
      modelFields={modelFields}
      measurementOptions={measurementOptions}
      countAdId={countAdId}
      isDataError={isDataError}
      isDataLoading={isDataLoading}
      isLoading={isLoading}
      loadedData={data}
      loadedBreakdown={loadedBreakdown}
      includeThumbnail={includeThumbnail}
      xAxisColumns={xAxisColumns}
      yAxisColumns={yAxisColumns}
      selectedRows={selectedRows}
      selectedColumns={selectedColumns}
      setSelectedColumns={setSelectedColumns}
      openData={openData}
      openMedia={openMedia}
    />
  );
};

const BarChartComponent = React.memo((props) => {
  const {
    width,
    height,
    model,
    modelFields,
    measurementOptions,
    disabled,
    countAdId,
    isLoading,
    isDataError,
    isDataLoading,
    loadedData,
    loadedBreakdown,
    includeThumbnail,
    xAxisColumns,
    yAxisColumns,
    selectedRows,
    selectedColumns,
    setSelectedColumns,
    openData,
    openMedia
  } = props;

  const xKey = xAxisColumns?.[0] || loadedBreakdown;
  const yKeys = yAxisColumns || [];

  const selectedRowColorScale = useRowsColorScale({
    rows: selectedRows,
    visualization: ChartType.BAR
  });
  const selectedColumnColorScale = useColumnsColorScale({
    columns: yKeys,
    visualization: ChartType.BAR
  });

  const placeholder = usePlaceholder({
    count: selectedRows?.length || Math.min(countAdId || Infinity, BAR_METRICS_LIMIT),
    breakdown: (xKey || loadedBreakdown) as Breakdown,
    model
  });

  const isEmptyFiltered =
    !isLoading &&
    !isDataLoading &&
    !loadedData?.length &&
    model.modelData.config.filters?.length > 0;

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
    bottom: includeThumbnail ? 110 : 65,
    left: firstMeasurementName ? 45 : 0,
    right: secondMeasurementName ? 45 : 0
  };

  const dynamicWidth = calculateDynamicWidth(data?.length, keys.length, width, margin);

  const xMax = dynamicWidth;
  const yMax = height - margin.top - margin.bottom;

  const xScale = scaleBand<string>({
    domain: (data || []).map((d) => (xKey && d[xKey]) || 'None'),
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
    openData,
    openMedia
  };

  return (
    <ChartLayout
      model={model}
      selectedChartType={ChartType.BAR}
      chartOptions={
        <MeasurementsSelect
          model={model}
          selectedColumns={selectedColumns}
          setSelectedColumns={setSelectedColumns}
          options={measurementOptions}
          // disabled={disabled}
          colorScale={colorScale}
        />
      }
      className='flex overflow-x-hidden overflow-y-hidden'
      height={height}
      width={width}
      isLoading={isLoading}
      isDataLoading={isDataLoading}
      isDataError={isDataError}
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
                    tickFormat={(v) => axisTickFormat(keys[0], v, modelFields)}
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
                        const handlePointerMove = (e: React.PointerEvent<SVGGElement>) => {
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
                            onPointerMove={handlePointerMove}
                            onPointerLeave={hideTooltip}
                            onClick={() => openData?.(data[barGroupIndex])}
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
                                    height={Math.max(bar.height, 2)}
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
                    tickFormat={(v) => axisTickFormat(keys[1], v, modelFields)}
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
});

export const getFieldLabel = (item: any, modelFields?: ModelField[]) => {
  const { key, value } = item;
  const format = modelFields?.filter((it) => it.propertyName === key)[0]?.renderFormat;

  return getShortMetricValueLabel(value, format);
};

const axisTickFormat = (propertyName: string, value: any, modelFields?: ModelField[]) => {
  const renderFormat = modelFields?.find((it) => it.propertyName == propertyName)?.renderFormat;

  if (renderFormat == 'USD') {
    return '$' + abbrNum(value);
  } else {
    return abbrNum(value);
  }
};
