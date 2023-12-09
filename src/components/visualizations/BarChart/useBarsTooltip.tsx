import React, { useCallback } from 'react';
import { useTooltip, useTooltipInPortal } from '@visx/tooltip';
import { BarGroupTooltipData } from './BarGroupTooltip';

export const useBarsTooltip = () => {
  const { containerRef } = useTooltipInPortal({
    scroll: true,
    detectBounds: true
  });

  const {
    showTooltip,
    hideTooltip,
    tooltipOpen,
    tooltipData,
    tooltipLeft = 0,
    tooltipTop = 0
  } = useTooltip<BarGroupTooltipData>({
    tooltipOpen: false
  });

  const handleBarsPointerMove = useCallback(
    (event: React.PointerEvent<SVGGElement>, tooltipData: BarGroupTooltipData) => {
      const tooltipLeft = 'clientX' in event ? event.clientX : 0;
      const tooltipTop = 'clientY' in event ? event.clientY : 0;

      showTooltip({
        tooltipData,
        tooltipLeft,
        tooltipTop
      });
    },
    [showTooltip]
  );

  return {
    containerRef,
    showTooltip,
    hideTooltip,
    tooltipOpen,
    tooltipData,
    tooltipLeft,
    tooltipTop,
    handleBarsPointerMove
  };
};
