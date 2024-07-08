import { Group } from '@visx/group';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useContext } from 'react';
import { BarChartLine } from '#/src/components/visualizations/BarChart/BarChartLine';
import { BarGroupOverlay } from '#/src/components/visualizations/BarChart/BarGroupOverlay';
import { BarLabel } from '#/src/components/visualizations/BarChart/MotionBar';
import { MotionBarStack } from '#/src/components/visualizations/BarChart/MotionBarStack';
import { Bar, BarGroup } from '#/src/components/visualizations/BarChart/series/types';
import { getFieldLabel } from '#/src/components/visualizations/BarChart/utils';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';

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
  modelFieldsMap?: ModelFieldsMap;
}> = React.memo((props) => {
  const {
    left,
    top = 0,
    width,
    height,
    xBandwidth,
    yMax,
    barGroups,
    focusedBar,
    focusedXAxisKey,
    focusedSeriesAxisKey,
    showPlaceholder,
    modelFieldsMap
  } = props;

  const { adsAccount } = useContext(ChartContext);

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
            return (
              <g key={barGroup.index} pointerEvents={'none'}>
                <motion.g
                  id={`bar-group-${barGroup.key}`}
                  exit={{ y: yMax }}
                  className={'bar-group bars-group-trigger cursor-pointer group/bars'}
                  data-group-index={barGroup.index}
                  data-group-key={barGroup.xKey}
                  pointerEvents={'bounding-box'}
                >
                  <BarGroupOverlay
                    left={barGroup.x0}
                    top={0}
                    width={xBandwidth}
                    height={height - top + 2}
                    focused={focusedSeriesAxisKey === barGroup.key}
                  />
                  <AnimatePresence>
                    {barGroup.barStacks.map((stack) => (
                      <MotionBarStack
                        key={`${barGroup.index}-${stack.index}-stack`}
                        id={`${barGroup.index}-${stack.index}`}
                        index={barGroup.index * barGroup.barStacks.length + (stack.index + 1)}
                        yMax={yMax}
                        x={stack.x}
                        y={stack.y}
                        width={stack.width}
                        height={stack.height}
                        bars={stack.bars}
                        loading={showPlaceholder}
                        selected={focusedSeriesAxisKey === barGroup.key}
                        focusedXAxisKey={focusedXAxisKey}
                      />
                    ))}
                  </AnimatePresence>
                </motion.g>
                <g pointerEvents={'none'}>
                  <AnimatePresence>
                    {showPlaceholder
                      ? null
                      : barGroup.barStacks.map((stack) => (
                          <BarLabel
                            key={`${barGroup.index}-${stack.index}-label`}
                            x={stack.x}
                            y={height - top - stack.height}
                            width={stack.width}
                            opacity={
                              (
                                !focusedXAxisKey
                                  ? stack.width > 40
                                  : stack.bars.some((bar) => focusedXAxisKey === bar.key)
                              )
                                ? 1
                                : 0
                            }
                          >
                            {getFieldLabel(
                              stack.key,
                              stack.value,
                              modelFieldsMap,
                              adsAccount?.currency
                            )}
                          </BarLabel>
                        ))}
                  </AnimatePresence>
                </g>
              </g>
            );
          })}
        </AnimatePresence>
      </Group>
      <AnimatePresence>
        {focusedBar ? <BarChartLine top={top} width={width} focusedBar={focusedBar} /> : null}
      </AnimatePresence>
    </svg>
  );
});
