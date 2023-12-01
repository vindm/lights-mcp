import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { scaleBand, scaleLinear, scaleOrdinal } from '@visx/scale';
import type { TickRendererProps } from '@visx/axis';
import { AxisBottom, AxisLeft, AxisRight } from '@visx/axis';
import { useTooltip, useTooltipInPortal } from '@visx/tooltip';
import { Group } from '@visx/group';
import { Text } from '@visx/text';
import { MeasurementOption, ModelFields, useGetQueryResult } from '#/src/api/datamodel';
import { abbrNum } from '#/src/utils/abbrNum';
import prepareDataForVisualization from '#/src/utils/prepareDataForVisualization';
import { AdBreakdownModel, ChartType } from '#/src/hooks/AdBreakdownModel';
import MetricsTags from '#/src/components/metrics/MetricsTags';
import { formatBreakdownLabel, labelColor, lineColor } from '../utils';
import { MotionBar } from '../MotionBar';
import { ChartLayout } from '../ChartLayout';
import AdvancedBarGroup from '../AdvancedBarGroup';
import { LoadingScreen } from '../LoadingScreen';
import { BarGroupTooltip, BarGroupTooltipData } from './BarGroupTooltip';
import { SVGThumbnail } from './SVGThumbnail';
import { BAR_METRICS_LIMIT, getLabelForBar } from './utils';
import { ItemVisualized } from '#/src/components/visualizations/types';

const BarChartContext = createContext({
  data: [],
  breakdown: '',
  xColorScale: (key: string) => 'primary-5',
  xBandwidth: 0,
  includeThumbnail: false,
  openData: (data: any) => {
    console.log(data);
  }
});

type BarChartProps = {
  model: AdBreakdownModel;
  width: number;
  height: number;
  openData?: (item: any) => void;
  modelFields: ModelFields[];
  measurementOptions?: MeasurementOption[];
  visualizedItems: ItemVisualized[];
  visualizedItemsColorScale: (key: string) => string;
  disabled?: boolean;
};

export default function BarChart(props: BarChartProps) {
  const { model, visualizedItems, visualizedItemsColorScale, modelFields, measurementOptions } =
    props;
  const modelData = model.modelData;

  const { data: result } = useGetQueryResult(model, ChartType.BAR);
  const queryResult = result?.result;

  const [data, setData] = useState<any[] | undefined>([]);
  const [keys, setKeys] = useState<string[]>([]);
  const [loadedBreakdown, setLoadedBreakdown] = useState<string>(modelData.breakdown);

  useEffect(() => {
    if (queryResult) {
      const slicedResult = visualizedItems.map((selected) => ({
        ...selected,
        ...queryResult.find((fetched) => fetched[modelData.breakdown] === selected.title)
      }));

      setData(slicedResult ? prepareDataForVisualization(slicedResult) : []);
      setKeys(modelData.vizMeasurements.BAR);
      setLoadedBreakdown(modelData.breakdown);
    }
  }, [queryResult, visualizedItems]);

  const firstMeasurementName =
    keys.length <= 2
      ? (modelFields || []).find((it) => it.propertyName == modelData.vizMeasurements.BAR[0])?.name
      : '';
  const secondMeasurementName =
    keys.length == 2
      ? (modelFields || []).find((it) => it.propertyName == modelData.vizMeasurements.BAR[1])?.name
      : '';

  const margin = {
    top: 40,
    bottom: model.includeThumbnail() ? 110 : 50,
    left: firstMeasurementName ? 45 : 0,
    right: secondMeasurementName ? 45 : 0
  };

  function calculateDynamicWidth() {
    const itemSize = (data || []).length;
    const metrics = (keys || []).length;
    return Math.max((metrics * 36 + 20) * itemSize, props.width);
  }
  const dynamicWidth = calculateDynamicWidth();

  const xMax = dynamicWidth - margin.left - margin.right;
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

  const colorScale = scaleOrdinal<string, string>({
    domain: keys,
    range: Array(8)
      .fill('')
      .map((_, i) => `accent-${i + 1}`)
  });

  const axisTickFormat = (propertyName: string, value: any) => {
    const renderFormat = (modelFields || []).find(
      (it) => it.propertyName == propertyName
    )?.renderFormat;

    if (renderFormat == 'USD') {
      return '$' + abbrNum(value);
    } else {
      return abbrNum(value);
    }
  };

  const contextValue = {
    data: data,
    breakdown: modelData.breakdown,
    xBandwidth: xScale.bandwidth(),
    xColorScale: visualizedItemsColorScale,
    includeThumbnail: model.includeThumbnail(),
    openData: props.openData
  };

  const { containerRef } = useTooltipInPortal({
    scroll: true,
    detectBounds: true
  });

  const {
    showTooltip,
    hideTooltip,
    tooltipOpen,
    tooltipData,
    tooltipLeft = 0,
    tooltipTop = 0
  } = useTooltip<BarGroupTooltipData>({
    tooltipOpen: false
  });

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<SVGGElement>, tooltipData: BarGroupTooltipData) => {
      const tooltipLeft = 'clientX' in event ? event.clientX : 0;
      const tooltipTop = 'clientY' in event ? event.clientY : 0;

      showTooltip({
        tooltipData,
        tooltipLeft,
        tooltipTop
      });
    },
    [showTooltip]
  );

  const handleMetricsChange = (metrics: string[]) => {
    const extraForTables = metrics.filter(
      (metric: string) => !model.modelData.vizMeasurements[ChartType.TABLE].includes(metric)
    );

    const vizMeasurements: Record<string, string[]> = {
      [ChartType.BAR]: metrics
    };

    if (extraForTables.length) {
      vizMeasurements[ChartType.TABLE] = [
        ...model.modelData.vizMeasurements[ChartType.TABLE],
        ...extraForTables
      ];
    }

    model.setMultipleVizMeasurements(vizMeasurements);
  };

  return (
    <ChartLayout
      model={model}
      selectedChartType={ChartType.BAR}
      chartOptions={
        measurementOptions && (
          <MetricsTags
            className='flex-1'
            value={modelData.vizMeasurements?.BAR}
            options={measurementOptions}
            disabled={props.disabled}
            limit={BAR_METRICS_LIMIT}
            colorScale={colorScale}
            onChange={handleMetricsChange}
          />
        )
      }
    >
      <div
        className='relative overflow-x-auto overflow-y-hidden'
        style={{
          height: `${props.height}px`,
          width: `${props.width}px`
        }}
      >
        <LoadingScreen height={props.height} queryResult={result} />
        {data && (
          <BarChartContext.Provider value={contextValue}>
            <svg
              ref={containerRef}
              width={dynamicWidth}
              height={props.height}
              viewBox={`0 0 ${dynamicWidth} ${props.height}`}
            >
              {[1, 2].includes(keys.length) && (
                <>
                  <AxisLeft
                    scale={yScale[keys[0]]}
                    top={margin.top}
                    left={margin.left}
                    stroke={lineColor}
                    tickLineProps={{ stroke: lineColor }}
                    tickLabelProps={{ fill: '#6F6F6F', fontFamily: 'Inter, sans-serif' }}
                    tickFormat={(v) => axisTickFormat(modelData.vizMeasurements.BAR[0], v)}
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
                </>
              )}
              {keys.length == 2 && (
                <>
                  <AxisRight
                    scale={yScale[keys[1]]}
                    top={margin.top}
                    left={margin.left + xMax}
                    stroke={lineColor}
                    tickLineProps={{ stroke: lineColor }}
                    labelProps={{ fill: labelColor }}
                    tickLabelProps={{ fill: '#6F6F6F', fontFamily: 'Inter, sans-serif' }}
                    tickFormat={(v) => axisTickFormat(modelData.vizMeasurements.BAR[1], v)}
                  />
                  <Text
                    x={margin.left + xMax}
                    y={margin.top - 15}
                    textAnchor='middle'
                    verticalAnchor='end'
                    className='text-gray-500 text-[10px] font-medium'
                  >
                    {secondMeasurementName}
                  </Text>
                </>
              )}
              <AxisBottom
                scale={xScale}
                stroke={lineColor}
                tickLineProps={{ stroke: lineColor }}
                labelProps={{ fill: labelColor }}
                tickLabelProps={{ fontFamily: 'Inter, sans-serif' }}
                top={yMax + margin.top}
                left={margin.left}
                tickComponent={(props) => <XTick {...props} />}
              />
              <Group top={margin.top} left={margin.left}>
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
                        handlePointerMove(e, {
                          barGroup,
                          title: data[barGroupIndex][loadedBreakdown],
                          thumbnailUrl: data[barGroupIndex].thumbnailUrl,
                          adsCount: data[barGroupIndex].countAdId
                        });
                      };

                      return (
                        <Group
                          key={`bar-group-${barGroup.index}-${loadedBreakdown}`}
                          left={barGroup.x0}
                          onPointerMove={onMouseMove}
                          onPointerLeave={hideTooltip}
                          fill={'white'}
                          pointerEvents={'bounding-box'}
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
                                  width={bar.width}
                                  height={bar.height}
                                  radius={16}
                                />
                              );
                            })}
                          </AnimatePresence>
                          {barGroup.bars.map((bar) => (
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
            <BarGroupTooltip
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

const XTick = (props: TickRendererProps) => {
  const context = useContext(BarChartContext);
  const item = useMemo(
    () => context.data.find((it) => it[context.breakdown] === props.formattedValue),
    [context.data, context.breakdown, props.formattedValue]
  );

  // @todo move to formatting logic
  const formatedText = formatBreakdownLabel(context.breakdown, props.formattedValue || '');

  const truncatedText =
    formatedText.length > 15 ? formatedText.substring(0, 15) + '...' : formatedText;

  if (item && context.includeThumbnail) {
    return (
      <SVGThumbnail
        x={props.x}
        y={props.y}
        size={48}
        color={context.xColorScale(item[context.breakdown])}
        title={truncatedText}
        href={item['thumbnailUrl']}
        clipPath='inset(0% round 2px)'
        xBandwidth={context.xBandwidth}
        onClick={() => context.openData(item)}
      />
    );
  } else {
    return (
      <g>
        <text {...props} y={props.y} width={context.xBandwidth}>
          {truncatedText}
        </text>
      </g>
    );
  }
};
