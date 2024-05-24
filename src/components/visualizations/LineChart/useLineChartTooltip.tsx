import { localPoint } from '@visx/event';
import { Point } from '@visx/point';
import { useTooltip, useTooltipInPortal } from '@visx/tooltip';
import { voronoi } from '@visx/voronoi';
import React, { useMemo, useState } from 'react';
import {
  Data,
  TooltipData,
  UseTypedTooltipReturn
} from '#/src/components/visualizations/LineChart/types';

export const hoveredCircleWidth = 16;
export const useLineChartTooltip = (props) => {
  const { series, scales, dynamicWidth, dynamicHeight, setFocusedKey } = props;

  const { tooltipData, tooltipLeft, tooltipTop, tooltipOpen, showTooltip, hideTooltip } =
    useTooltip() as UseTypedTooltipReturn;

  const { containerRef, containerBounds } = useTooltipInPortal({
    detectBounds: true,
    scroll: true
  });

  const [cursor, setCursor] = useState<{ x: number } | null>(null);

  console.log({ series, scales });

  const voronoiLayout = voronoi<Data>({
    x: scales.x,
    y: scales.y,
    width: dynamicWidth,
    height: dynamicHeight
  })(series.flat());

  const handleMouseOver = (event: React.PointerEvent<SVGGElement>) => {
    const point = localPoint((event.target as SVGGElement)['ownerSVGElement'] as Element, event);
    const neighborRadius = 50;

    const closest = point && voronoiLayout.find(point.x, point.y, neighborRadius);

    if (!closest) {
      hideTooltip();
      setFocusedKey(null);

      return;
    }

    setFocusedKey(closest.data.key);

    setCursor({
      x: scales.x(point)
    });
    showTooltip({
      tooltipLeft: scales.x(closest.data) + containerBounds.left,
      tooltipTop: scales.y(closest.data) + containerBounds.top,
      tooltipData: closest.data as TooltipData
    });
  };

  const handleMouseLeave = () => {
    hideTooltip();
    setFocusedKey(null);
  };

  return {
    containerRef,
    tooltipData,
    tooltipLeft,
    tooltipTop,
    tooltipOpen,
    hideTooltip,
    handleMouseOver,
    handleMouseLeave,
    cursor
  };
};
