import { GridColumns, GridRows } from '@visx/grid';
import React from 'react';
import { classNames } from '#/packages/ui';

export const ChartAxisGuidelines = (props) => {
  const {
    width,
    height,
    left,
    top,
    yLeftScale,
    yLeftClassName,
    yRightScale,
    yRightClassName,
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
          tickValues={yLeftScale.ticks().slice(1)}
          strokeDasharray={'4,4'}
          width={rowsWidth}
          height={height}
          className={classNames('transition-opacity delay-100 duration-300', yLeftClassName)}
        />
      ) : null}
      {yRightScale ? (
        <GridRows
          left={rowsLeft}
          top={top}
          scale={yRightScale}
          tickValues={yRightScale.ticks().slice(1)}
          width={rowsWidth}
          height={height}
          className={classNames('transition-opacity delay-100 duration-300', yRightClassName)}
        />
      ) : null}
    </svg>
  );
};
