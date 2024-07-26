import { AnimatePresence, motion } from 'framer-motion';
import React, { useCallback, useContext } from 'react';
import { BarGroupOverlay } from '#/src/components/visualizations/BarChart/BarGroupOverlay';
import { MotionBarLabel } from '#/src/components/visualizations/BarChart/MotionBarLabel';
import { StackedBars } from '#/src/components/visualizations/BarChart/MotionBarStack';
import { BarGroup, BarStack } from '#/src/components/visualizations/BarChart/series/types';
import { getFieldLabel } from '#/src/components/visualizations/BarChart/utils';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { useModelFields } from '#/src/hooks/useModelFields';

const minBarWidthForLabel = 28;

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
> = (props) => {
  const {
    id,
    barGroup,
    top = 0,
    height,
    xBandwidth,
    yMax,
    selected,
    hasSelected,
    focusedXAxisKey,
    focusedBarStack,
    showPlaceholder,
    ...rest
  } = props;

  const { adsAccountId, currency } = useContext(ChartContext);
  const { modelFieldsMap } = useModelFields(adsAccountId);
  const getStackLabel = useCallback(
    (stack: BarStack) => getFieldLabel(stack.key, stack.value, modelFieldsMap, currency),
    [currency, modelFieldsMap]
  );

  return (
    <g
      {...rest}
      fill={'red'}
      data-group-key={barGroup.xKey}
      data-group-index={barGroup.index}
      pointerEvents={'all'}
      className={'bar-group bars-group-trigger cursor-pointer'}
    >
      <motion.g
        initial={{ y: yMax }}
        animate={{ y: 0 }}
        exit={{ y: yMax }}
        transition={{ duration: 0.5 }}
        className={'group/bars'}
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
              key={`${barGroup.xKey}-${stack.index}-stack`}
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
      {showPlaceholder
        ? null
        : barGroup.barStacks.map((stack) => {
            const focusedStack = stack.bars.some((bar) => focusedXAxisKey === bar.key);

            let opacity = 0;

            if (stack.width > minBarWidthForLabel) {
              opacity = focusedXAxisKey ? 0 : hasSelected ? 0.75 : 1;
            }

            if (selected) {
              opacity = focusedXAxisKey ? 0.75 : 1;
            }

            if (focusedStack) {
              opacity = selected ? 1 : 0.75;
            }

            // const opacity =
            //   !focusedXAxisKey && !selected
            //     ? stack.width > minBarWidthForLabel
            //       ? 1
            //       : 0
            //     : selected
            //       ? stack.width > minBarWidthForLabel
            //         ? 1
            //         : focusedStack
            //           ? 1
            //           : 0
            //       : focusedStack
            //         ? 0.7
            //         : 0;

            return (
              <MotionBarLabel
                key={`${barGroup.xKey}-${stack.key}-label`}
                x={stack.x}
                y={height - top - stack.height}
                width={stack.width}
                opacity={opacity}
              >
                {getStackLabel(stack)}
              </MotionBarLabel>
            );
          })}
    </g>
  );
};
