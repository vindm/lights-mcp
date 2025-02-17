import { GridColumns, GridRows } from '@visx/grid';
import { AnyD3Scale } from '@visx/scale';
import React, { memo, useMemo } from 'react';
import { OffsetConfig } from '#/src/components/visualizations/Chart/types';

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
  offset?: OffsetConfig;
  margin?: OffsetConfig;
}> = memo((props) => {
  const {
    width,
    height,
    left = 0,
    top = 0,
    offset = {},
    margin = {},
    yLeftScaleTicks,
    yRightScaleTicks,
    yLeftScaleOpacity = 1,
    yRightScaleOpacity = 1,
    yLeftScale,
    yRightScale,
    xBottomScale,
    xBottomNumTicks,
    xBottomLeft = 0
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
          left={xBottomLeft}
          top={top + (offset?.top || 0)}
          scale={xBottomScale}
          width={width}
          height={height - (offset?.top || 0) - (offset?.bottom || 0)}
          tickValues={xBottomNumTicks}
        />
      ) : null}
      {yLeftScale ? (
        <g opacity={yLeftScaleOpacity} className={'transition-opacity duration-300 delay-500'}>
          <GridRows
            left={offset?.left || left}
            top={top}
            scale={yLeftScale}
            width={width - (offset?.left || 0) - (offset?.right || 0)}
            height={height}
            tickValues={yLeftTicks}
            stroke={'rgba(0,0,0,0.05)'}
            numTicks={Math.max(Math.round(height / 80), 2)}
          />
        </g>
      ) : null}
      {yRightScale ? (
        <g opacity={yRightScaleOpacity} className={'transition-opacity duration-300 delay-500'}>
          <GridRows
            left={offset?.left || left}
            top={top}
            scale={yRightScale}
            strokeDasharray={'8,8'}
            width={width + (offset?.left || 0) + (offset?.right || 0)}
            height={height}
            tickValues={yRightTicks}
            stroke={'rgba(0,0,0,0.05)'}
            numTicks={Math.max(Math.round(height / 80), 2)}
          />
        </g>
      ) : null}
    </svg>
  );
});
