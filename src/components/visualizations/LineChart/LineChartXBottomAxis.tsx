import { AxisBottom } from '@visx/axis';
import { format } from 'date-fns';
import React from 'react';
import { tickWidth } from '#/src/components/visualizations/LineChart/LineChartBody';
import {
  axisLineClassName,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';

export const LineChartXBottomAxis = (props) => {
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
