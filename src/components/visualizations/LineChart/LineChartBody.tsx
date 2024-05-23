import { curveCatmullRom } from '@visx/curve';
import { Group } from '@visx/group';
import { AreaStack, Circle } from '@visx/shape';
import { motion } from 'framer-motion';
import React, { useContext } from 'react';
import { classNames } from '#/packages/ui';
import { LineChartContext } from '#/src/components/visualizations/LineChart/LineChartContext';
import { LineChartTooltip } from '#/src/components/visualizations/LineChart/LineChartTooltip';
import { LinePath } from '#/src/components/visualizations/LineChart/LinePath';
import { Series, SeriesDatum } from '#/src/components/visualizations/LineChart/types';
import {
  hoveredCircleWidth,
  useLineChartTooltip
} from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import { placeholderColorScale } from '#/src/components/visualizations/utils';
import { AdsAccount } from '#/src/types/Workspace';

export const tickWidth = 70;

export const LineChartBody = (props: { adsAccount: AdsAccount }) => {
  const {
    keys,
    data,
    xKey,
    xScale,
    yKey,
    yScale,
    seriesKey,
    margin,
    width,
    dynamicWidth,
    dynamicHeight,
    focusedKey,
    setFocusedKey,
    colorScale,
    adsAccount,
    modelFields,
    firstMeasurementLabel,
    stacked
  } = props;

  const { includeThumbnail, breakdown, openData } = useContext(LineChartContext);

  const {
    containerRef,
    tooltipData,
    tooltipLeft,
    tooltipTop,
    tooltipOpen,
    handleMouseOver,
    handleMouseLeave
  } = useLineChartTooltip({
    data,
    xKey,
    yKey,
    seriesKey,
    xScale,
    yScale,
    margin,
    dynamicWidth,
    dynamicHeight,
    setFocusedKey
  });

  const finalFocusedKey = tooltipData?.[seriesKey] || focusedKey;

  const series: Series[] = keys.map((k) => {
    const values = data.filter((d) => d[seriesKey] === k);

    const d: { x: Date; y: number }[] = values.map((d) => ({
      x: d[xKey],
      y: d[yKey]
    }));

    d.sort((a, b) => Number(a.x) - Number(b.x));

    return { key: k, thumbnailUrl: values?.[0]?.thumbnailUrl, data: d };
  });

  const stackedSeries = data
    .sort((a, b) => Number(a[xKey]) - Number(b[xKey]))
    .reduce(
      (acc, datum) => ({
        ...acc,
        [datum[xKey]]: {
          ...acc[datum[xKey]],
          [xKey]: datum[xKey],
          [datum[seriesKey]]: datum[yKey]
        }
      }),
      {}
    );

  return (
    <>
      <svg
        ref={containerRef}
        width={dynamicWidth}
        height={dynamicHeight}
        viewBox={`0 0 ${dynamicWidth} ${dynamicHeight}`}
        className={'relative z-10'}
      >
        <Group top={0} left={hoveredCircleWidth / 2}>
          {stacked ? (
            <AreaStack
              curve={curveCatmullRom}
              top={margin.top}
              left={margin.left}
              data={Object.values(stackedSeries)}
              keys={keys}
              x={(d) => xScale(d.data[xKey])}
              y0={(d) => yScale(d[0])}
              y1={(d) => yScale(d[1])}
            >
              {({ stacks, path }) =>
                stacks.map((stack) => {
                  console.log(stack);

                  return (
                    <motion.path
                      initial={false}
                      animate={{ d: path(stack) }}
                      key={`stack-${stack.key}`}
                      className={`fill-${colorScale(stack.key)}`}
                    />
                  );
                })
              }
            </AreaStack>
          ) : (
            series.map((s) => {
              const focused = s.key === finalFocusedKey;
              const highlighted = !finalFocusedKey || focused;
              const color = highlighted ? colorScale(s.key) : placeholderColorScale(s.key);

              return (
                <Group key={s.key}>
                  <LinePath
                    curve={curveCatmullRom}
                    strokeWidth={focused ? 4 : 2}
                    data={s.data}
                    color={color}
                    x={(d: SeriesDatum) => xScale(d.x) ?? 0}
                    y={(d: SeriesDatum) => yScale(d.y) ?? 0}
                  />
                  {s.data.map((point, pointIndex) => {
                    const selected =
                      s.key === tooltipData?.[seriesKey] && point.x === tooltipData?.[xKey];

                    return (
                      <Circle
                        key={`point-${s.key}-${pointIndex}`}
                        className={classNames(
                          `dot transition-all`,
                          `stroke-[3px] stroke-${color}`,
                          selected ? 'fill-white' : `fill-${color}`
                        )}
                        cx={xScale(point.x)}
                        cy={yScale(point.y)}
                        r={selected ? 6 : 2}
                      />
                    );
                  })}
                </Group>
              );
            })
          )}
        </Group>
        <rect
          x={hoveredCircleWidth / 2}
          y={0}
          width={dynamicWidth}
          height={dynamicHeight}
          fill='transparent'
          onPointerMove={handleMouseOver}
          onPointerLeave={handleMouseLeave}
          onClick={() => (tooltipData ? openData(tooltipData) : null)}
          className={tooltipData ? 'cursor-pointer' : ''}
        />
      </svg>

      <LineChartTooltip
        tooltipOpen={tooltipOpen}
        tooltipData={tooltipData}
        tooltipLeft={tooltipLeft}
        tooltipTop={tooltipTop}
        width={width}
        xKey={xKey}
        yKey={yKey}
        xScale={xScale}
        breakdown={breakdown}
        includeThumbnail={includeThumbnail}
        label={firstMeasurementLabel}
        modelFields={modelFields}
        adsAccount={adsAccount}
      />
    </>
  );
};
