import { AnimatePresence, motion } from 'framer-motion';
import React, { useCallback, useContext, useMemo } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { classNames } from '#/packages/ui';
import { BarChartSeriesGroupLabels } from '#/src/components/visualizations/BarChart/BarChartSeriesGroupLabels';
import { BarGroupOverlay } from '#/src/components/visualizations/BarChart/BarGroupOverlay';
import { BarGroup, BarStack } from '#/src/components/visualizations/BarChart/series/types';
import { StackedBars } from '#/src/components/visualizations/BarChart/StackedBars';
import { getFieldLabel } from '#/src/components/visualizations/BarChart/utils';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { normalizeKey } from '#/src/components/visualizations/utils';

const groupTransition = { duration: 0.5 };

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
> = (props) => {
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

  const {
    id,
    adsAccountIds,
    currency,
    disableToolTip,
    disableScales,
    isStatic,
    focusedExternally
  } = useContext(ChartContext);

  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const getStackLabel = useCallback(
    (stack: BarStack) => {
      return getFieldLabel(
        stack.key.replace('-prev', ''),
        stack.value,
        modelFieldsMap,
        currency,
        stack.countAdId
      );
    },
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
        transition={groupTransition}
        className={disableScales ? '' : 'group/bars'}
      >
        {disableToolTip && !focusedExternally ? null : (
          <BarGroupOverlay
            left={barGroup.x0}
            top={40}
            width={xBandwidth}
            height={height - top + 2}
            focused={selected}
            focusedExternally={focusedExternally}
          />
        )}
        <AnimatePresence>
          {barGroup.barStacks.map((stack) => (
            <StackedBars
              key={`${id}-${normalizeKey(barGroup.xKey)}-${stack.key}-stack`}
              id={`${id}-${barGroup.index}-${stack.index}`}
              index={barGroup.index * barGroup.barStacks.length + (stack.index + 1)}
              bars={stack.bars}
              x={stack.x}
              y={stack.y}
              stackKey={stack.key}
              disableScales={disableScales}
              dashed={stack.dashed}
              offset={Math.max(0.5, stack.width / 10)}
              loading={showPlaceholder}
              selected={selected}
              hasSelected={hasSelected}
              focused={stack.bars.some((bar) => focusedXAxisKey === bar.key)}
              focusedExternally={focusedExternally}
            />
          ))}
        </AnimatePresence>
      </motion.g>
      {showPlaceholder || disableScales ? null : (
        <BarChartSeriesGroupLabels
          id={id}
          barGroup={barGroup}
          focusedXAxisKey={focusedXAxisKey}
          hasSelected={hasSelected}
          selected={selected}
          height={height}
          top={top}
          xMax={xMax}
          getStackLabel={getStackLabel}
        />
      )}
    </g>
  );
};
