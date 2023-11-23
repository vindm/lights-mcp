import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { scaleBand, scaleLinear, scaleOrdinal } from '@visx/scale';
import { AxisBottom, AxisLeft, AxisRight } from '@visx/axis';
import type { TickRendererProps } from '@visx/axis';
import { Group } from '@visx/group';
import { Text } from '@visx/text';
import { getMeasurementOptions, useGetModelFields, useGetQueryResult } from '#/src/api/datamodel';
import MetricsTags from '../MetricsTags';
import { abbrNum } from '../../utils/abbrNum';
import { ChartLayout } from './ChartLayout';
import { AdBreakdownModel, ChartType } from '../../hooks/AdBreakdownModel';
import { classNames } from '../../utils/classNames';
import AdvancedBarGroup from './AdvancedBarGroup';
import { LoadingScreen } from './LoadingScreen';
import { COLORS, formatBreakdownLabel } from './utils';
import { MotionBar } from './MotionBar';

const BarChartContext = createContext({
  data: [],
  breakdown: '',
  xBandwidth: 0,
  includeThumbnail: false,
  openData: (data: any) => {
    console.log(data);
  }
});

type BarChartProps = {
  workspaceId: string;
  model: AdBreakdownModel;
  width: number;
  height: number;
  openData?: (item: any) => void;
  modelFields: any[];
  disabled?: boolean;
  itemsSelected: string[];
};

const lineColor = 'rgb(239, 236, 227)';
const labelColor = 'rgb(75, 85, 99)';

export default function BarChart(props: BarChartProps) {
  const { model, itemsSelected } = props;
  const modelData = model.modelData;

  const { data: result } = useGetQueryResult(model, ChartType.BAR);
  const queryResult = result?.result;
  const { data: modelFields } = useGetModelFields(modelData.adsAccountId);
  const measurementOptions = getMeasurementOptions(modelFields);

  const [data, setData] = useState<any[] | undefined>([]);
  const [keys, setKeys] = useState<string[]>([]);
  const [loadedBreakdown, setLoadedBreakdown] = useState<string>(modelData.breakdown);

  useEffect(() => {
    if (queryResult) {
      const slicedResult = queryResult.filter((it) =>
        itemsSelected.includes(it[modelData.breakdown])
      );

      setData(
        model.postProcessing && slicedResult ? model.postProcessing(slicedResult) : slicedResult
      );
      setKeys(modelData.vizMeasurements.BAR);
      setLoadedBreakdown(modelData.breakdown);
    }
  }, [queryResult, itemsSelected]);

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
    range: COLORS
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
    includeThumbnail: model.includeThumbnail(),
    openData: props.openData
  };

  function getLabelForBar(bar: any) {
    const { key, value } = bar;
    const format = props.modelFields.filter((it) => it.propertyName === key)[0]?.renderFormat;

    if (value == null) {
      return 'None';
    }

    if (format == 'PERCENTAGE') {
      return abbrNum(roundToDecimal(value * 100)) + '%';
    }

    if (format == 'USD') {
      return '$' + abbrNum(roundToDecimal(value));
    } else {
      return abbrNum(roundToDecimal(value));
    }
  }

  return (
    <ChartLayout
      model={model}
      selectedChartType={'BAR'}
      chartOptions={
        measurementOptions && (
          <MetricsTags
            options={measurementOptions}
            className='flex-1'
            value={modelData.vizMeasurements?.BAR}
            disabled={props.disabled}
            colorScale={colorScale}
            onChange={model.setVizMeasurements.bind(model, 'BAR')}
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
                    labelProps={{ fill: labelColor }}
                    tickLabelProps={{ fill: '#6F6F6F', fontFamily: 'Inter, sans-serif' }}
                    tickFormat={(v) => axisTickFormat(modelData.vizMeasurements.BAR[0], v)}
                  />
                  <Text
                    x={margin.left}
                    y={margin.top - 15}
                    textAnchor='middle'
                    verticalAnchor='end'
                    className='text-xs'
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
                    className='text-xs'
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
                tickComponent={(props: TickRendererProps) => <XTick {...props} />}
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
                    barGroups.map((barGroup, barGroupIndex) => (
                      <Group
                        key={`bar-group-${barGroup.index}-${loadedBreakdown}`}
                        left={barGroup.x0}
                      >
                        <AnimatePresence>
                          {barGroup.bars.map((bar, barIndex) => {
                            const index = barGroupIndex * keys.length + barIndex;
                            return (
                              <MotionBar
                                x={bar.x}
                                y={bar.y}
                                width={bar.width}
                                index={index}
                                key={`bar-group-${barGroupIndex}-${barIndex}`}
                                height={bar.height}
                                yMax={yMax}
                                radius={16}
                                fill={bar.color}
                              />
                            );
                          })}
                        </AnimatePresence>
                        {barGroup.bars.map((bar) => (
                          <Text
                            key={`bar-group-${barGroup.index}-${barGroup.x0}-${bar.key}-b`}
                            x={bar.x + bar.width / 2}
                            y={bar.y}
                            fill={labelColor}
                            fontSize={12}
                            dy={'-.5em'}
                            width={bar.width}
                            textAnchor='middle'
                          >
                            {getLabelForBar(bar)}
                          </Text>
                        ))}
                      </Group>
                    ))
                  }
                </AdvancedBarGroup>
              </Group>
            </svg>
          </BarChartContext.Provider>
        )}
        {/*query?.query && <Tooltip text={query.query}><a href="#" className="text-indigo-600 mt-5">See sql
                query</a></Tooltip>*/}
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
        {...props}
        size={48}
        title={truncatedText}
        href={item['thumbnailUrl']}
        clip-path='inset(0% round 4px)'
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

export function SVGThumbnail(
  props: React.SVGProps<SVGImageElement> & {
    x: number;
    y: number;
    size: number;
    xBandwidth: number;
    title?: string;
  }
) {
  const { size, xBandwidth, title, onClick, ...rest } = props;
  const [failed, setFailed] = useState(false);
  const [hoverState, setHoverState] = useState(false);

  const x = props.x - size / 2;
  const y = props.y - 8;

  return (
    <g
      className={'cursor-pointer text-gray-500'}
      onMouseEnter={() => setHoverState(true)}
      onMouseLeave={() => setHoverState(false)}
      onClick={onClick}
    >
      <rect
        fill='#FFF'
        stroke='#76C5E7'
        strokeWidth='3'
        x={x - 2}
        y={y - 2}
        width={size + 4}
        height={size + 4}
        rx='4'
        ry='4'
        className={classNames('imageBorder', hoverState ? 'opacity-100' : 'opacity-70')}
      />
      {failed ? (
        <svg
          x={x - 2.25 + size / 2 - 19.5 / 2}
          y={y - 2.25 - 2 + size / 2 - 15 / 2}
          stroke='currentColor'
          fill='none'
        >
          <path
            stroke-linecap='round'
            stroke-linejoin='round'
            d='M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z'
          />
        </svg>
      ) : (
        <image
          {...rest}
          x={x}
          y={y}
          width={size}
          height={size}
          onError={() => {
            setFailed(true);
          }}
        />
      )}
      {title ? (
        <text
          textAnchor={'middle'}
          className='text-xs'
          x={props.x}
          y={y + 48 + 20}
          width={xBandwidth}
        >
          {title}
        </text>
      ) : null}
    </g>
  );
}

function roundToDecimal(num) {
  return Math.round((num + Number.EPSILON) * 100) / 100;
}
