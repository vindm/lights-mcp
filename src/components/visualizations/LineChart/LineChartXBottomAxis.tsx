import { AxisBottom } from '@visx/axis';
import { format } from 'date-fns';
import React from 'react';
import { TimeBucket } from '#/packages/model/types/AdBreakdownModel';
import { classNames } from '#/packages/ui';
import {
  axisLineClassName,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';

export const LineChartXBottomAxis = React.memo((props) => {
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
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className={'relative'}>
      <AxisBottom
        scale={xScale}
        top={top}
        left={left}
        axisLineClassName={axisLineClassName}
        tickLineProps={{ className: tickLineClassName }}
        tickLabelProps={(v, i) => ({
          className: classNames(
            tickLabelClassName,
            i === 0 ? 'translate-x-1' : i === xDomain.length - 1 ? '-translate-x-2' : ''
          ),
          textAnchor: i === 0 ? 'start' : i === xDomain.length - 1 ? 'end' : 'middle',
          visibility: showPlaceholder ? 'hidden' : undefined
        })}
        tickValues={xDomain}
        tickFormat={(v: any, i) => {
          if (v && (isOverflow || i % widthRatio === 0)) {
            return (
              v &&
              format(
                v,
                props.timeBucket === TimeBucket.DAILY
                  ? 'EEE, MMM d'
                  : props.timeBucket === TimeBucket.MONTHLY
                    ? 'MMM'
                    : 'MMM d'
              )
            );
          }

          return '';
        }}
      />
    </svg>
  );
});
