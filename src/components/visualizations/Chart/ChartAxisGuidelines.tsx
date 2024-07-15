import { GridColumns, GridRows } from '@visx/grid';
import { ScaleBand, ScaleLinear, ScaleLogarithmic } from 'd3-scale';
import React, { useMemo } from 'react';

export const ChartAxisGuidelines: React.FC<{
  width: number;
  height: number;
  left?: number;
  top?: number;
  yLeftScaleOpacity?: number;
  yRightScaleOpacity?: number;
  yLeftScale?: ScaleLinear<any, number> | ScaleLogarithmic<any, number>;
  yRightScale?: ScaleLinear<any, number> | ScaleLogarithmic<any, number>;
  xBottomScale?: ScaleBand<string>;
  xBottomNumTicks?: string[];
  xBottomLeft?: number;
  rowsWidth?: number;
  rowsLeft?: number;
}> = React.memo((props) => {
  const {
    width,
    height,
    left = 0,
    top = 0,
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

  const yLeftTicks = useMemo(() => yLeftScale?.ticks?.().slice(1) || [], [yLeftScale]);
  const yRightTicks = useMemo(() => yRightScale?.ticks?.().slice(1) || [], [yRightScale]);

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
