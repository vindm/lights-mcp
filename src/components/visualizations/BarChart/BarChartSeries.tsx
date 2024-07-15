import { Group } from '@visx/group';
import { AnimatePresence } from 'framer-motion';
import React from 'react';
import { BarChartLine } from '#/src/components/visualizations/BarChart/BarChartLine';
import { BarChartSeriesGroup } from '#/src/components/visualizations/BarChart/BarChartSeriesGroup';
import { Bar, BarGroup } from '#/src/components/visualizations/BarChart/series/types';
import { useFocusedItems } from '#/src/components/visualizations/BarChart/useFocusedItems';

export const BarChartSeries: React.FC<{
  id: string;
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
    id,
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
            return (
              <BarChartSeriesGroup
                key={barGroup.index}
                id={id}
                barGroup={barGroup}
                top={top}
                height={height}
                xBandwidth={xBandwidth}
                yMax={yMax}
                focusedXAxisKey={focusedXAxisKey}
                hasSelected={Boolean(focusedSeriesAxisKey)}
                showPlaceholder={showPlaceholder}
                selected={barGroup === focusedBarGroup}
                focusedBarStack={focusedBarStack}
              />
            );
          })}
        </AnimatePresence>
      </Group>
      <AnimatePresence>
        {focusedBarStack && focusedBar ? (
          <BarChartLine
            top={top}
            width={width}
            focusedBarStack={focusedBarStack}
            focusedBar={focusedBar}
          />
        ) : null}
      </AnimatePresence>
    </svg>
  );
});
