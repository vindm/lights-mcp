import React, { memo } from 'react';
import { Bar } from '#/src/components/visualizations/BarChart/series/types';

export const StackedBarsTriggers: React.FC<{
  id: string;
  top?: number;
  bars: Bar[];
}> = memo((props) => {
  const { id, bars, top = 0 } = props;

  return (
    <g>
      {bars.map((bar) => (
        <rect
          key={`${id}-${bar.index}-section-group-trigger`}
          data-group-key={bar.key}
          className={'bar-trigger'}
          pointerEvents={'all'}
          fill={'none'}
          x={bar.x}
          y={bar.y + top}
          width={bar.width}
          height={bar.height}
        />
      ))}
    </g>
  );
});
