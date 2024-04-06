import { AxisLeft, AxisRendererProps, AxisRight } from '@visx/axis';
import React from 'react';
import { classNames } from '#/packages/ui';
import { AxisHeader } from '#/src/components/visualizations/AxisHeader';
import {
  axisLineClassName,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';

export const ChartAxisY: React.FC<
  {
    side?: 'left' | 'right';
    label: string;
    height: number;
    width: number;
    top: number;
    left: number;
    showPlaceholder?: boolean;
    className?: string;
  } & Partial<AxisRendererProps<any>>
> = (props) => {
  const {
    side = 'left',
    label,
    top,
    left,
    width,
    height,
    showPlaceholder,
    className,
    ...rest
  } = props;

  const AxisComponent = side === 'left' ? AxisLeft : AxisRight;

  return (
    <div className={classNames('relative', className)}>
      <AxisHeader label={label} top={top} side={side} />
      <svg
        className={classNames('sticky shrink-0', {
          'right-0': side === 'right',
          'left-0': side === 'left'
        })}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
      >
        <AxisComponent
          top={top}
          left={left}
          axisLineClassName={axisLineClassName}
          tickLineProps={{ className: tickLineClassName }}
          tickLabelProps={{
            className: tickLabelClassName,
            visibility: showPlaceholder ? 'hidden' : undefined
          }}
          {...rest}
        />
      </svg>
    </div>
  );
};
