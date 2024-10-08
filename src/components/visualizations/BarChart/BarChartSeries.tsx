import { Group } from '@visx/group';
import { AnimatePresence } from 'framer-motion';
import React from 'react';
import { BarChartLine } from '#/src/components/visualizations/BarChart/BarChartLine';
import { BarChartSeriesGroup } from '#/src/components/visualizations/BarChart/BarChartSeriesGroup';
import { BarGroup } from '#/src/components/visualizations/BarChart/series/types';
import { useFocusedItems } from '#/src/components/visualizations/BarChart/useFocusedItems';
import { normalizeKey } from '#/src/components/visualizations/utils';

export const BarChartSeries: React.FC<{
  id: string;
  top?: number;
  left?: number;
  width: number;
  height: number;
  xBandwidth: number;
  yMax: number;
  barGroups: BarGroup[];
  focusedXAxisKey?: string;
  focusedSeriesAxisKey?: string;
  isStatic?: boolean;
  showPlaceholder?: boolean;
}> = (props) => {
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
    showPlaceholder,
    isStatic
  } = props;

  const { focusedBar, focusedBarStack, focusedBarGroup } = useFocusedItems({
    barGroups,
    focusedXAxisKey,
    focusedSeriesAxisKey
  });

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <Group left={left} top={top} className={'group/chart'}>
        <AnimatePresence>
          {barGroups.map((barGroup) => (
            <BarChartSeriesGroup
              key={normalizeKey([id, barGroup.xKey].join('-'))}
              id={id}
              barGroup={barGroup}
              top={top}
              height={height}
              xBandwidth={xBandwidth}
              yMax={yMax}
              xMax={width}
              width={width}
              focusedXAxisKey={focusedXAxisKey}
              hasSelected={Boolean(focusedSeriesAxisKey)}
              showPlaceholder={showPlaceholder}
              selected={barGroup === focusedBarGroup}
              focusedBarStack={focusedBarStack}
              isStatic={isStatic}
            />
          ))}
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
};
