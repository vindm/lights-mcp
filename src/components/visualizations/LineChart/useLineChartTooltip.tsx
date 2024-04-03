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
  const { data, xKey, yKey, xScale, yScale, margin, dynamicWidth, dynamicHeight } = props;

  const { tooltipData, tooltipLeft, tooltipTop, tooltipOpen, showTooltip, hideTooltip } =
    useTooltip() as UseTypedTooltipReturn;

  const { containerRef, containerBounds } = useTooltipInPortal({
    detectBounds: true,
    scroll: true
  });

  console.log({
    data,
    margin,
    dynamicWidth,
    dynamicHeight,
    xScale,
    yScale,
    xKey,
    yKey
  });

  const getVoronoiLayout = useMemo(
    () =>
      voronoi<Data>({
        x: (d) => xScale(d[xKey]) ?? 0,
        y: (d) => {
          return yScale(d[yKey]) ?? 0;
        },
        width: dynamicWidth - margin.right,
        height: dynamicHeight - margin.top - margin.bottom
      }),
    [xKey, yKey, xScale, yScale, dynamicWidth, margin]
  );

  const voronoiLayout = useMemo(() => getVoronoiLayout(data), [data, getVoronoiLayout]);

  const handleMouseOver = (event: React.PointerEvent<SVGGElement>) => {
    const point = localPoint((event.target as SVGGElement)['ownerSVGElement'] as Element, event);
    const neighborRadius = 50;

    if (!point) {
      return;
    }

    const closest = voronoiLayout.find(point.x, point.y - margin.top, neighborRadius);

    if (closest) {
      showTooltip({
        tooltipLeft: (xScale(closest.data[xKey]) || 0) + containerBounds.left + hoveredCircleWidth,
        tooltipTop: (yScale(closest.data[yKey]) || 0) + containerBounds.top + margin.top,
        tooltipData: closest.data as TooltipData
      });
    }
  };

  return {
    containerRef,
    tooltipData,
    tooltipLeft,
    tooltipTop,
    tooltipOpen,
    hideTooltip,
    handleMouseOver
  };
};
