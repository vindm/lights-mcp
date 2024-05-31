import { AxisBottom } from '@visx/axis';
import { format } from 'date-fns';
import React from 'react';
import { hoveredCircleWidth } from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import {
  axisLineClassName,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';

export const LineChartXBottomAxis = (props) => {
  const {
    top = 0,
    left = 0,
    xScale,
    xDomain,
    width,
    height,
    showPlaceholder,
    tickWidth = 70
  } = props;

  const ticksWidth = xDomain.length * tickWidth;
  const isOverflow = width > ticksWidth;
  const widthRatio = Math.ceil(ticksWidth / width);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width + hoveredCircleWidth / 2} ${height}`}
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
          if (v && (isOverflow || i % widthRatio === 0)) {
            return v && format(v, 'MMM d');
          }

          return '';
        }}
      />
    </svg>
  );
};
