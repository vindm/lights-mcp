import { Group } from '@visx/group';
import { AnimatePresence } from 'framer-motion';
import React, { useMemo } from 'react';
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
  showPlaceholder?: boolean;
}> = (props) => {
  const {
    id,
    adsAccountIds,
    currency,
    disableToolTip,
    disableScales,
    isStatic,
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

  const { focusedBar, focusedBarStack } = useFocusedItems({
    barGroups,
    focusedXAxisKey,
    focusedSeriesAxisKey
  });

  const keys = [...new Set(barGroups.map((group) => group.xKey))];
  const barGroupsMap = useMemo(
    () => new Map(barGroups.map((group) => [group.xKey, group])),
    [barGroups]
  );

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <Group left={left} top={top} className={'group/chart'} data-testid={`bar-chart-groups`}>
        <AnimatePresence>
          {keys.map((barGroupKey) => {
            return (
              <BarChartSeriesGroup
                key={normalizeKey([id, barGroupKey].join('-'))}
                barGroup={barGroupsMap.get(barGroupKey)}
                top={top}
                height={height}
                xBandwidth={xBandwidth}
                yMax={yMax}
                xMax={width}
                width={width}
                focusedXAxisKey={focusedXAxisKey}
                hasSelected={Boolean(focusedSeriesAxisKey)}
                showPlaceholder={showPlaceholder}
                selected={barGroupKey === focusedSeriesAxisKey}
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
};
