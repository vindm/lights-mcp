import { GridColumns, GridRows } from '@visx/grid';
import { AnyD3Scale } from '@visx/scale';
import React, { useMemo } from 'react';

export const ChartAxisGuidelines: React.FC<{
  width: number;
  height: number;
  left?: number;
  top?: number;
  yLeftScaleTicks?: number[];
  yRightScaleTicks?: number[];
  yLeftScaleOpacity?: number;
  yRightScaleOpacity?: number;
  yLeftScale?: AnyD3Scale;
  yRightScale?: AnyD3Scale;
  xBottomScale?: AnyD3Scale;
  xBottomNumTicks?: number[];
  xBottomLeft?: number;
  rowsWidth?: number;
  rowsLeft?: number;
}> = React.memo((props) => {
  const {
    width,
    height,
    left = 0,
    top = 0,
    yLeftScaleTicks,
    yRightScaleTicks,
    yLeftScaleOpacity = 1,
    yRightScaleOpacity = 1,
    yLeftScale,
    yRightScale,
    xBottomScale,
    xBottomNumTicks,
    xBottomLeft = 0,
    rowsWidth = width,
    rowsLeft = left
  } = props;

  const yLeftTicks = useMemo(
    () => yLeftScaleTicks || yLeftScale?.ticks?.().slice(1) || [],
    [yLeftScale, yLeftScaleTicks]
  );
  const yRightTicks = useMemo(
    () => yRightScaleTicks || yRightScale?.ticks?.().slice(1) || [],
    [yRightScale, yRightScaleTicks]
  );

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
        <g opacity={yLeftScaleOpacity} className={'transition-opacity duration-300 delay-500'}>
          <GridRows
            left={rowsLeft}
            top={top}
            scale={yLeftScale}
            tickValues={yLeftTicks}
            strokeDasharray={'4,4'}
            width={rowsWidth}
            height={height}
          />
        </g>
      ) : null}
      {yRightScale ? (
        <g opacity={yRightScaleOpacity} className={'transition-opacity duration-300 delay-500'}>
          <GridRows
            left={rowsLeft}
            top={top}
            scale={yRightScale}
            tickValues={yRightTicks}
            width={rowsWidth}
            height={height}
          />
        </g>
      ) : null}
    </svg>
  );
});
