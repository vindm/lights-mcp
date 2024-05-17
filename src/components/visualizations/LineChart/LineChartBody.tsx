import { AxisBottom } from '@visx/axis';
import { curveCatmullRom } from '@visx/curve';
import { Group } from '@visx/group';
import { Bar, Circle } from '@visx/shape';
import { format } from 'date-fns';
import React, { useContext } from 'react';
import { classNames, objectHash } from '#/packages/ui';
import { ChartTooltip } from '#/src/components/visualizations/Chart/ChartTooltip';
import { LineChartContext } from '#/src/components/visualizations/LineChart/LineChartContext';
import { LinePath } from '#/src/components/visualizations/LineChart/LinePath';
import { SeriesDatum } from '#/src/components/visualizations/LineChart/types';
import { getFieldLabel } from '#/src/components/visualizations/LineChart/uitls';
import {
  hoveredCircleWidth,
  useLineChartTooltip
} from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import {
  axisLineClassName,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';
import { AdsAccount } from '#/src/types/Workspace';

export const tickWidth = 70;

export const LineChartBody = (props: { adsAccount: AdsAccount }) => {
  const {
    data,
    xKey,
    yKey,
    series,
    xScale,
    yScale,
    xDomain,
    margin,
    dynamicWidth,
    dynamicHeight,
    yMax,
    showPlaceholder,
    colorScale,
    adsAccount,
    modelFields,
    firstMeasurementLabel
  } = props;

  const { includeThumbnail, breakdown } = useContext(LineChartContext);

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
    xScale,
    yScale,
    margin,
    dynamicWidth,
    dynamicHeight
  });

  return (
    <>
      <svg
        ref={containerRef}
        width={dynamicWidth}
        height={dynamicHeight}
        viewBox={`0 0 ${dynamicWidth} ${dynamicHeight}`}
        className={'relative z-10'}
      >
        <AxisBottom
          scale={xScale}
          top={dynamicHeight - margin.bottom}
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

        <Group top={margin.top} left={hoveredCircleWidth / 2}>
          {series.map((s, i) => {
            return (
              <LinePath
                key={s.key + ':' + i}
                curve={curveCatmullRom}
                strokeWidth={2}
                data={s.data}
                color={colorScale(s.key)}
                x={(d: SeriesDatum) => xScale(d.x) ?? 0}
                y={(d: SeriesDatum) => yScale(d.y) ?? 0}
              />
            );
          })}

          {data.map((point, i) => {
            const selected = objectHash(tooltipData) == objectHash(point);

            return (
              <Circle
                key={`point-${point}-${i}`}
                className={classNames(
                  `dot`,
                  `stroke-[3px] stroke-${colorScale(point[breakdown])}`,
                  selected ? 'fill-white' : `fill-${colorScale(point[breakdown])}`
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

      <ChartTooltip
        isOpen={tooltipOpen}
        position={{ x: tooltipLeft || 0, y: tooltipTop || 0 }}
        breakDown={tooltipData?.[breakdown]}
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
              getFieldLabel(yKey, tooltipData?.[yKey], modelFields, adsAccount?.currency)}
          </div>
        </div>
      </ChartTooltip>
    </>
  );
};
