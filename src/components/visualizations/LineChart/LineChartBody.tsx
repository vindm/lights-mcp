import { AxisBottom } from '@visx/axis';
import { curveCatmullRom } from '@visx/curve';
import { Group } from '@visx/group';
import { Circle } from '@visx/shape';
import { format } from 'date-fns';
import React, { useContext } from 'react';
import { classNames } from '#/packages/ui';
import { LineChartContext } from '#/src/components/visualizations/LineChart/LineChartContext';
import { LineChartTooltip } from '#/src/components/visualizations/LineChart/LineChartTooltip';
import { LinePath } from '#/src/components/visualizations/LineChart/LinePath';
import { SeriesDatum } from '#/src/components/visualizations/LineChart/types';
import {
  hoveredCircleWidth,
  useLineChartTooltip
} from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import {
  axisLineClassName,
  placeholderColorScale,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';
import { AdsAccount } from '#/src/types/Workspace';

export const tickWidth = 70;

export const LineChartBody = (props: { adsAccount: AdsAccount }) => {
  const {
    data,
    xKey,
    xScale,
    yKey,
    yScale,
    seriesKey,
    series,
    margin,
    width,
    dynamicWidth,
    dynamicHeight,
    focusedKey,
    setFocusedKey,
    colorScale,
    adsAccount,
    modelFields,
    firstMeasurementLabel
  } = props;

  const { includeThumbnail, breakdown, openData } = useContext(LineChartContext);

  const {
    containerRef,
    tooltipData,
    tooltipLeft,
    tooltipTop,
    tooltipOpen,
    hideTooltip,
    handleMouseOver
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
          {series.map((s, i) => (
            <LinePath
              key={s.key + ':' + i}
              curve={curveCatmullRom}
              strokeWidth={2}
              data={s.data}
              color={
                !finalFocusedKey || s.key === finalFocusedKey
                  ? colorScale(s.key)
                  : placeholderColorScale(s.key)
              }
              x={(d: SeriesDatum) => xScale(d.x) ?? 0}
              y={(d: SeriesDatum) => yScale(d.y) ?? 0}
            />
          ))}

          {data.map((point, i) => {
            const selected = [xKey, seriesKey].every((key) => tooltipData?.[key] === point[key]);
            const highlighted = !finalFocusedKey || finalFocusedKey === point[seriesKey];

            const color = highlighted
              ? colorScale(point[breakdown])
              : placeholderColorScale(point[breakdown]);

            return (
              <Circle
                key={`point-${point}-${i}`}
                className={classNames(
                  `dot transition-all`,
                  `stroke-[3px] stroke-${color}`,
                  selected ? 'fill-white' : `fill-${color}`
                )}
                cx={xScale(point[xKey])}
                cy={yScale(point[yKey])}
                r={selected ? 6 : 2}
              />
            );
          })}
        </Group>
        <rect
          x={hoveredCircleWidth / 2}
          y={0}
          width={dynamicWidth}
          height={dynamicHeight}
          fill='transparent'
          onPointerMove={handleMouseOver}
          onPointerLeave={hideTooltip}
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

export const LineChartXAxisBottom = (props) => {
  const { top = 0, left = 0, xScale, xDomain, width, height, showPlaceholder } = props;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={'relative z-10'}
    >
      <AxisBottom
        scale={xScale}
        top={top}
        left={left}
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
            width > xDomain.length * tickWidth ||
            i % Math.ceil(tickWidth / (width / xDomain.length)) === 0
          ) {
            return format(v, 'MMM d');
          }

          return '';
        }}
      />
    </svg>
  );
};
