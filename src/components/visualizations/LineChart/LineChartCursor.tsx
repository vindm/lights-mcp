import { Line } from '@visx/shape';
import React, { memo } from 'react';
import { OffsetConfig } from '#/src/components/visualizations/Chart/types';

export const LineChartCursor: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  offset: OffsetConfig;
}> = memo((props) => {
  const { x, y, width, height, offset } = props;

  return (
    <>
      <Line
        x1={x}
        x2={x}
        y1={offset.top}
        y2={height}
        className={'stroke-primary-500/50 pointer-events-none'}
        strokeDasharray={'4,4'}
      />
      <Line
        x1={offset.left}
        x2={width - offset.right}
        y1={y}
        y2={y}
        className={'stroke-primary-500/50 pointer-events-none'}
        strokeDasharray={'4,4'}
      />
    </>
  );
});
