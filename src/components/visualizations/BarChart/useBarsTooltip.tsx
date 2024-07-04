import { useTooltip, useTooltipInPortal } from '@visx/tooltip';
import throttle from 'lodash/throttle';
import React, { useCallback, useEffect, useMemo, useTransition } from 'react';
import { BarChartTooltipData } from './BarChartTooltip';

export const useBarsTooltip = (props) => {
  const { containerRef } = useTooltipInPortal({
    scroll: true,
    detectBounds: true
  });

  const {
    barGroups,
    focusedXAxisKey,
    focusedSeriesAxisKey,
    setFocusedXAxisKey,
    setFocusedSeriesAxisKey
  } = props;

  const {
    showTooltip,
    hideTooltip,
    tooltipOpen,
    tooltipData,
    tooltipLeft = 0,
    tooltipTop = 0
  } = useTooltip<BarChartTooltipData>({
    tooltipOpen: false
  });

  const handleBarsPointerMove = useMemo(
    () =>
      throttle((event) => {
        const tooltipLeft = 'clientX' in event ? event.clientX : 0;
        const tooltipTop = 'clientY' in event ? event.clientY : 0;

        const barGroupElem = event.target.closest('.bars-group-trigger');
        const barElem = event.target.closest('.bar-trigger');

        const barGroupIndex = barGroupElem?.dataset.groupIndex;
        const barGroupSeriesAxisKey = barGroupElem?.dataset.groupKey;
        const barXAxisKey = barElem?.dataset.groupKey;

        const barGroup = barGroups?.[barGroupIndex];

        const nextXAxisKey = barXAxisKey ?? null;
        const nextSeriesAxisKey = barGroupSeriesAxisKey ?? null;

        setFocusedXAxisKey(nextXAxisKey);
        setFocusedSeriesAxisKey(nextSeriesAxisKey);

        if (barGroup) {
          showTooltip({
            tooltipData: barGroup,
            tooltipLeft,
            tooltipTop
          });
        } else if (tooltipOpen) {
          hideTooltip();
        }
      }, 50),
    [barGroups]
  );

  const handlePointerLeave = () => {
    hideTooltip();
    setFocusedXAxisKey(null);
    setFocusedSeriesAxisKey(null);
  };

  return {
    containerRef,
    showTooltip,
    hideTooltip,
    tooltipOpen,
    tooltipData,
    tooltipLeft,
    tooltipTop,
    handleBarsPointerMove,
    handlePointerLeave
  };
};
