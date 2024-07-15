import { Bar, BarGroup, BarStack } from '#/src/components/visualizations/BarChart/series/types';

export const useFocusedItems = (props: {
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
