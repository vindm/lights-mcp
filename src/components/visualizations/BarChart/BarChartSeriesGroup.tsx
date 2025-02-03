import { AnimatePresence, motion } from 'framer-motion';
import React, { useCallback, useContext, useMemo } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { classNames } from '#/packages/ui';
import { BarGroupOverlay } from '#/src/components/visualizations/BarChart/BarGroupOverlay';
import { BarGroup, BarStack } from '#/src/components/visualizations/BarChart/series/types';
import { StackedBars } from '#/src/components/visualizations/BarChart/StackedBars';
import { getFieldLabel } from '#/src/components/visualizations/BarChart/utils';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartLabel } from '#/src/components/visualizations/Chart/ChartLabel';
import { normalizeKey } from '#/src/components/visualizations/utils';

const minBarWidthForLabel = 28;

export const BarChartSeriesGroup: React.FC<
  React.ComponentProps<'g'> & {
    barGroup: BarGroup;
    top: number;
    height: number;
    xMax: number;
    yMax: number;
    xBandwidth: number;
    showPlaceholder?: boolean;
    selected?: boolean;
    hasSelected?: boolean;
    focusedXAxisKey?: string;
  }
> = React.memo((props) => {
  const {
    barGroup,
    top = 0,
    height,
    xBandwidth,
    xMax,
    yMax,
    selected,
    hasSelected,
    focusedXAxisKey,
    showPlaceholder,
    ...rest
  } = props;

  const { id, adsAccountIds, currency, disableToolTip, disableScales, isStatic } =
    useContext(ChartContext);
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);
  const getStackLabel = useCallback(
    (stack: BarStack) =>
      getFieldLabel(stack.key.replace('-prev', ''), stack.value, modelFieldsMap, currency),
    [currency, modelFieldsMap]
  );

  const variants = useMemo(
    () => ({
      hidden: { y: yMax },
      visible: { y: 0 }
    }),
    [yMax]
  );

  return (
    <g
      {...rest}
      data-group-key={barGroup.xKey}
      data-group-index={barGroup.index}
      pointerEvents={'all'}
      className={classNames(
        disableScales ? '' : 'bar-group bars-group-trigger',
        isStatic ? '' : 'cursor-pointer'
      )}
    >
      <motion.g
        exit={'hidden'}
        initial={'hidden'}
        animate={'visible'}
        variants={variants}
        transition={{ duration: 0.5 }}
        className={disableScales ? '' : 'group/bars'}
      >
        {disableToolTip ? null : (
          <BarGroupOverlay
            left={barGroup.x0}
            top={40}
            width={xBandwidth}
            height={height - top + 2}
            focused={selected}
          />
        )}
        <AnimatePresence>
          {barGroup.barStacks.map((stack) => (
            <StackedBars
              key={`${id}-${normalizeKey(barGroup.xKey)}-${stack.index}-stack`}
              id={`${id}-${barGroup.index}-${stack.index}`}
              index={barGroup.index * barGroup.barStacks.length + (stack.index + 1)}
              bars={stack.bars}
              x={stack.x}
              y={stack.y}
              stackKey={stack.key}
              dashed={stack.dashed}
              offset={Math.max(0.5, stack.width / 10)}
              loading={showPlaceholder}
              selected={selected}
              hasSelected={hasSelected}
              focused={stack.bars.some((bar) => focusedXAxisKey === bar.key)}
            />
          ))}
        </AnimatePresence>
      </motion.g>
      {showPlaceholder || disableToolTip || disableScales
        ? null
        : barGroup.barStacks.map((stack) => {
            const focusedStack = stack.bars.some((bar) => focusedXAxisKey === bar.key);

            let opacity = 0;

            if (stack.width > minBarWidthForLabel) {
              opacity = focusedXAxisKey ? 0 : hasSelected ? 0.75 : 1;
            }

            if (selected) {
              opacity = stack.width > minBarWidthForLabel ? (focusedXAxisKey ? 0.85 : 1) : 0;
            }

            if (focusedStack) {
              opacity = selected ? 1 : 0.85;
            }

            return (
              <ChartLabel
                key={`${id}-${normalizeKey(barGroup.xKey)}-${normalizeKey(stack.key)}-label`}
                className={classNames('delay-300', selected ? 'font-medium delay-10' : '')}
                x={stack.x}
                y={height - top - stack.height}
                xMax={xMax}
                yMin={-top}
                yMax={height + top}
                width={stack.width}
                opacity={opacity}
              >
                {getStackLabel(stack)}
              </ChartLabel>
            );
          })}
    </g>
  );
});
