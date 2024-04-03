import { GridColumns, GridRows } from '@visx/grid';
import { Group } from '@visx/group';
import React from 'react';

export const ChartAxisGuidelines = (props) => {
  const { width, height, left, top, yLeftScale, yRightScale, xBottomScale } = props;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={'absolute inset-0 z-0'}
    >
      <Group left={left} top={top}>
        {yLeftScale ? (
          <GridRows
            scale={yLeftScale}
            strokeDasharray={'4,4'}
            numTicks={6}
            width={width}
            height={height - top}
            className={'stroke-gray-100'}
          />
        ) : null}
        {yRightScale ? (
          <GridRows
            scale={yRightScale}
            numTicks={6}
            width={width}
            height={height - top}
            className={'stroke-gray-100'}
          />
        ) : null}
        {xBottomScale ? (
          <GridColumns
            scale={xBottomScale}
            numTicks={xBottomScale.numTicks()}
            width={width}
            height={height - top}
            className={'stroke-gray-100'}
          />
        ) : null}
      </Group>
    </svg>
  );
};
