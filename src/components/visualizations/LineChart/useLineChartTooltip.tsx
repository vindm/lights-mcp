import { localPoint } from '@visx/event';
import { useTooltip, useTooltipInPortal } from '@visx/tooltip';
import { voronoi } from '@visx/voronoi';
import React, { useMemo } from 'react';
import {
  Data,
  TooltipData,
  UseTypedTooltipReturn
} from '#/src/components/visualizations/LineChart/types';

export const hoveredCircleWidth = 16;
export const useLineChartTooltip = (props) => {
  const {
    data,
    xKey,
    yKey,
    seriesKey,
    xScale,
    yScale,
    dynamicWidth,
    dynamicHeight,
    setFocusedKey
  } = props;

  const { tooltipData, tooltipLeft, tooltipTop, tooltipOpen, showTooltip, hideTooltip } =
    useTooltip() as UseTypedTooltipReturn;

  const { containerRef, containerBounds } = useTooltipInPortal({
    detectBounds: true,
    scroll: true
  });

  const getVoronoiLayout = useMemo(
    () =>
      voronoi<Data>({
        x: (d) => xScale(d[xKey]) ?? 0,
        y: (d) => {
          return yScale(d[yKey]) ?? 0;
        },
        width: dynamicWidth,
        height: dynamicHeight
      }),
    [xKey, yKey, xScale, yScale, dynamicWidth]
  );

  const voronoiLayout = useMemo(() => getVoronoiLayout(data), [data, getVoronoiLayout]);

  const handleMouseOver = (event: React.PointerEvent<SVGGElement>) => {
    const point = localPoint((event.target as SVGGElement)['ownerSVGElement'] as Element, event);
    const neighborRadius = 50;

    const closest = point && voronoiLayout.find(point.x, point.y, neighborRadius);

    if (!closest) {
      hideTooltip();
      setFocusedKey(null);

      return;
    }

    setFocusedKey(closest.data[seriesKey]);
    showTooltip({
      tooltipLeft: (xScale(closest.data[xKey]) || 0) + containerBounds.left,
      tooltipTop: (yScale(closest.data[yKey]) || 0) + containerBounds.top,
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
    handleMouseLeave
  };
};
