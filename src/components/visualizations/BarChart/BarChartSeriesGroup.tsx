import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import { BarGroupOverlay } from '#/src/components/visualizations/BarChart/BarGroupOverlay';
import {
  StackedBars,
  StackedBarsLabel
} from '#/src/components/visualizations/BarChart/MotionBarStack';
import { BarGroup, BarStack } from '#/src/components/visualizations/BarChart/series/types';

export const BarChartSeriesGroup: React.FC<
  React.ComponentProps<'g'> & {
    barGroup: BarGroup;
    top: number;
    height: number;
    yMax: number;
    xBandwidth: number;
    showPlaceholder?: boolean;
    selected: boolean;
    hasSelected: boolean;
    focusedXAxisKey?: string;
    focusedBarStack?: BarStack;
  }
> = React.memo((props) => {
  const {
    id,
    barGroup,
    top = 0,
    height,
    xBandwidth,
    yMax,
    focusedXAxisKey,
    showPlaceholder,
    selected,
    hasSelected,
    focusedBarStack,
    ...rest
  } = props;

  return (
    <g pointerEvents={'none'} {...rest}>
      <motion.g
        data-group-key={barGroup.xKey}
        data-group-index={barGroup.index}
        initial={{ y: yMax }}
        animate={{ y: 0 }}
        exit={{ y: yMax }}
        transition={{ duration: 0.5 }}
        className={'bar-group bars-group-trigger cursor-pointer group/bars'}
        pointerEvents={'bounding-box'}
      >
        <BarGroupOverlay
          key={`${barGroup.index}-overlay`}
          left={barGroup.x0}
          top={0}
          width={xBandwidth}
          height={height - top + 2}
          focused={selected}
        />
        <AnimatePresence>
          {barGroup.barStacks.map((stack) => (
            <StackedBars
              key={`${barGroup.index}-${stack.bars[0].key}-stack`}
              id={`${id}-${barGroup.index}-${stack.index}`}
              index={barGroup.index * barGroup.barStacks.length + (stack.index + 1)}
              bars={stack.bars}
              x={stack.x}
              y={stack.y}
              offset={Math.max(0.5, stack.width / 10)}
              loading={showPlaceholder}
              selected={selected}
              hasSelected={hasSelected}
              focused={focusedBarStack === stack}
              focusedBarKey={focusedXAxisKey}
            />
          ))}
        </AnimatePresence>
      </motion.g>
      <g pointerEvents={'none'}>
        <AnimatePresence>
          {showPlaceholder
            ? null
            : barGroup.barStacks.map((stack) => (
                <StackedBarsLabel
                  key={`${barGroup.index}-${stack.index}-label`}
                  stack={stack}
                  top={top}
                  height={height}
                  visible={
                    !focusedXAxisKey
                      ? stack.width > 40
                      : stack.bars.some((bar) => focusedXAxisKey === bar.key)
                  }
                />
              ))}
        </AnimatePresence>
      </g>
    </g>
  );
});
