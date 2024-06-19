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
    xBottomLeft = 0,
    rowsWidth = width,
    rowsLeft = left
  } = props;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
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
        />
      ) : null}
      {yLeftScale ? (
        <GridRows
          left={rowsLeft}
          top={top}
          scale={yLeftScale}
          strokeDasharray={'4,4'}
          width={rowsWidth}
          height={height}
        />
      ) : null}
      {yRightScale ? (
        <GridRows left={rowsLeft} top={top} scale={yRightScale} width={rowsWidth} height={height} />
      ) : null}
    </svg>
  );
};
