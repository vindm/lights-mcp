import { GridColumns, GridRows } from '@visx/grid';
import React from 'react';
import { hoveredCircleWidth } from '#/src/components/visualizations/LineChart/useLineChartTooltip';

export const ChartAxisGuidelines = (props) => {
  const {
    width,
    height,
    left,
    top,
    yLeftScale,
    yRightScale,
    xBottomScale,
    xBottomNumTicks,
    xBottomLeft = 0
  } = props;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width + hoveredCircleWidth / 2} ${height}`}
      className={'absolute inset-0 z-0'}
    >
      {xBottomScale ? (
        <GridColumns
          left={left + xBottomLeft}
          top={top}
          scale={xBottomScale}
          width={width}
          height={height}
          tickValues={xBottomNumTicks}
          className={'stroke-gray-100'}
        />
      ) : null}
      {yLeftScale ? (
        <GridRows
          left={left}
          top={top}
          scale={yLeftScale}
          strokeDasharray={'4,4'}
          numTicks={6}
          tickValues={yLeftScale.ticks()}
          width={width}
          height={height}
          className={'stroke-gray-100'}
        />
      ) : null}
      {yRightScale ? (
        <GridRows
          left={left}
          top={top}
          scale={yRightScale}
          numTicks={6}
          tickValues={yRightScale.ticks()}
          width={width}
          height={height}
          className={'stroke-gray-100'}
        />
      ) : null}
    </svg>
  );
};
