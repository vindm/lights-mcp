import { Group } from '@visx/group';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useContext } from 'react';
import { BarChartLine } from '#/src/components/visualizations/BarChart/BarChartLine';
import { BarGroupOverlay } from '#/src/components/visualizations/BarChart/BarGroupOverlay';
import { BarLabel } from '#/src/components/visualizations/BarChart/MotionBar';
import { MotionBarStack } from '#/src/components/visualizations/BarChart/MotionBarStack';
import { Bar, BarGroup, BarStack } from '#/src/components/visualizations/BarChart/series/types';
import { getFieldLabel } from '#/src/components/visualizations/BarChart/utils';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';

const useFocusedItems = (props: {
  barGroups: BarGroup[];
  focusedXAxisKey?: string;
  focusedSeriesAxisKey?: string;
}) => {
  const { barGroups, focusedSeriesAxisKey, focusedXAxisKey } = props;

  let focusedBar: Bar | undefined;
  let focusedBarStack: BarStack | undefined;
  let focusedBarGroup: BarGroup | undefined;

  barGroups.some((barGroup) => {
    if (barGroup.xKey === focusedSeriesAxisKey) {
      focusedBarGroup = barGroup;

      barGroup?.barStacks?.some((barStack) => {
        const bar = barStack.bars.find((bar) => focusedXAxisKey === bar.key);

        if (bar) {
          focusedBar = bar;
          focusedBarStack = barStack;

          return true;
        }
      });

      return true;
    }
  });

  return {
    focusedBar,
    focusedBarStack,
    focusedBarGroup
  };
};

export const BarChartSeries: React.FC<{
  top?: number;
  left?: number;
  width: number;
  height: number;
  xBandwidth: number;
  yMax: number;
  barGroups: BarGroup[];
  focusedBar?: Bar;
  focusedXAxisKey?: string;
  focusedSeriesAxisKey?: string;
  showPlaceholder?: boolean;
}> = React.memo((props) => {
  const {
    left,
    top = 0,
    width,
    height,
    xBandwidth,
    yMax,
    barGroups,
    focusedXAxisKey,
    focusedSeriesAxisKey,
    showPlaceholder
  } = props;

  const { focusedBar, focusedBarStack, focusedBarGroup } = useFocusedItems({
    barGroups,
    focusedXAxisKey,
    focusedSeriesAxisKey
  });

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={'relative z-10'}
    >
      <Group left={left} top={top} className={'group/chart'} pointerEvents={'bounding-box'}>
        <AnimatePresence>
          {barGroups.map((barGroup) => {
            const selected = barGroup === focusedBarGroup;

            return (
              <g key={barGroup.key} pointerEvents={'none'}>
                <g
                  data-group-key={barGroup.xKey}
                  data-group-index={barGroup.index}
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
                      <MotionBarStack
                        key={`${barGroup.key}-${stack.key}-stack`}
                        id={`${barGroup.index}-${stack.index}`}
                        index={barGroup.index * barGroup.barStacks.length + (stack.index + 1)}
                        bars={stack.bars}
                        x={stack.x}
                        y={stack.y}
                        yMax={yMax}
                        offset={Math.max(0.5, stack.width / 10)}
                        loading={showPlaceholder}
                        selected={selected}
                        focusedXAxisKey={focusedXAxisKey}
                        focused={focusedBarStack === stack}
                      />
                    ))}
                  </AnimatePresence>
                </g>
                {/*<g pointerEvents={'none'}>*/}
                {/*  <AnimatePresence>*/}
                {/*    {showPlaceholder*/}
                {/*      ? null*/}
                {/*      : barGroup.barStacks.map((stack) => (*/}
                {/*          <MotionBarStackLabel*/}
                {/*            key={`${barGroup.index}-${stack.index}-label`}*/}
                {/*            stack={stack}*/}
                {/*            top={top}*/}
                {/*            height={height}*/}
                {/*            visible={*/}
                {/*              !focusedXAxisKey*/}
                {/*                ? stack.width > 40*/}
                {/*                : stack.bars.some((bar) => focusedXAxisKey === bar.key)*/}
                {/*            }*/}
                {/*          />*/}
                {/*        ))}*/}
                {/*  </AnimatePresence>*/}
                {/*</g>*/}
              </g>
            );
          })}
        </AnimatePresence>
      </Group>
      {/*<AnimatePresence>*/}
      {/*  {focusedBarStack && focusedBar ? (*/}
      {/*    <BarChartLine*/}
      {/*      top={top}*/}
      {/*      width={width}*/}
      {/*      focusedBarStack={focusedBarStack}*/}
      {/*      focusedBar={focusedBar}*/}
      {/*    />*/}
      {/*  ) : null}*/}
      {/*</AnimatePresence>*/}
    </svg>
  );
});

export const MotionBarStackLabel = (props: {
  stack: BarStack;
  top: number;
  height: number;
  visible: boolean;
}) => {
  const { stack, top, height, visible } = props;

  const { modelFieldsMap, adsAccount } = useContext(ChartContext);

  return (
    <BarLabel
      x={stack.x}
      y={height - top - stack.height}
      width={stack.width}
      opacity={visible ? 1 : 0}
    >
      {getFieldLabel(stack.key, stack.value, modelFieldsMap, adsAccount?.currency)}
    </BarLabel>
  );
};
