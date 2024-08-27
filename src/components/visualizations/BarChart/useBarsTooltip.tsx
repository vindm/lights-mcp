import { useTooltip } from '@visx/tooltip';
import React, { useCallback, useRef } from 'react';
import { BarGroup } from '#/src/components/visualizations/BarChart/series/types';

export const useBarsTooltip = (props) => {
  const { barGroups, setFocusedXAxisKey, setFocusedSeriesAxisKey } = props;

  const containerRef = useRef<HTMLDivElement | null>(null);

  const {
    showTooltip,
    hideTooltip,
    tooltipOpen,
    tooltipData,
    tooltipLeft = 0,
    tooltipTop = 0
  } = useTooltip<BarGroup>({
    tooltipOpen: false
  });

  const isTouchDevice = useRef(
    typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
  ).current;

  const handleBarsPointerMove = useCallback(
    (event: React.PointerEvent) => {
      if (isTouchDevice) return;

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
      } else {
        hideTooltip();
      }
    },
    [barGroups, hideTooltip]
  );

  const handlePointerLeave = useCallback(() => {
    if (isTouchDevice) return;

    hideTooltip();
    setFocusedXAxisKey(null);
    setFocusedSeriesAxisKey(null);
  }, [hideTooltip, setFocusedXAxisKey, setFocusedSeriesAxisKey]);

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
