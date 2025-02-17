import React, { memo } from 'react';
import { classNames } from '#/packages/ui';
import { BarGroup, BarStack } from '#/src/components/visualizations/BarChart/series/types';
import { ChartLabel } from '#/src/components/visualizations/Chart/ChartLabel';
import { normalizeKey } from '#/src/components/visualizations/utils';

const minBarWidthForLabel = 28;
export const BarChartSeriesGroupLabels: React.FC<{
  id: string;
  barGroup: BarGroup;
  top: number;
  height: number;
  xMax: number;
  selected?: boolean;
  hasSelected?: boolean;
  focusedXAxisKey?: string;
  getStackLabel(stack: BarStack): React.ReactNode;
}> = memo((props) => {
  const { id, barGroup, focusedXAxisKey, hasSelected, selected, height, top, xMax, getStackLabel } =
    props;

  return barGroup.barStacks.map((stack) => {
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
  });
});
