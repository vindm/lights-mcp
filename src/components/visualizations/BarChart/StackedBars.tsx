import { motion } from 'framer-motion';
import React, { memo } from 'react';
import { classNames } from '#/packages/ui';
import { Bar } from '#/src/components/visualizations/BarChart/series/types';
import { StackedBarsGradient } from '#/src/components/visualizations/BarChart/StackedBarsGradient';
import { StackedBarsPath } from '#/src/components/visualizations/BarChart/StackedBarsPath';
import { StackedBarsTriggers } from '#/src/components/visualizations/BarChart/StackedBarsTriggers';

interface StackedBarsProps extends React.ComponentProps<'g'> {
  id: string;
  index: number;
  x: number;
  y: number;
  offset: number;
  label?: string | number;
  loading?: boolean;
  bars: Bar[];
  className?: string;
  selected?: boolean;
}

const dashedStyle = {
  maskImage: 'repeating-linear-gradient(-45deg,black 0 2px,transparent 3px 5px)'
};

export const StackedBars: React.FC<StackedBarsProps> = memo((props) => {
  const {
    id,
    x,
    y,
    offset,
    bars,
    loading,
    focused,
    focusedExternally,
    selected,
    hasSelected,
    stackKey,
    dashed,
    disableScales,
    ...rest
  } = props;

  return (
    <motion.g
      {...rest}
      pointerEvents={'all'}
      initial={'hidden'}
      animate={'visible'}
      className={'group/stacked-bar-group'}
    >
      <defs>
        <StackedBarsGradient
          id={id}
          bars={bars}
          selected={selected}
          hasSelected={hasSelected}
          focused={focused}
        />
      </defs>
      <StackedBarsPath
        id={id}
        x={x}
        y={y}
        bars={bars}
        offset={offset}
        fill={`url(#${id}-stack-gradient)`}
        className={classNames(
          loading
            ? 'animate-pulse'
            : disableScales
              ? ''
              : selected
                ? 'stroke-black/50 stroke-1'
                : 'group-hover/stacked-bar-group:stroke-black/50 group-hover/stacked-bar-group:stroke-1'
        )}
        style={dashed ? dashedStyle : null}
      />
      {disableScales ? null : <StackedBarsTriggers id={id} bars={bars} top={y} />}
    </motion.g>
  );
});
