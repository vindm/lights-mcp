import { localPoint } from '@visx/event';
import { useTooltip, useTooltipInPortal } from '@visx/tooltip';
import { voronoi } from '@visx/voronoi';
import React, { useMemo } from 'react';
import { Datum, SeriesConfig, TooltipData } from '#/src/components/visualizations/LineChart/types';

export const hoveredCircleWidth = 20;
export const useLineChartTooltip = (props: {
  series: SeriesConfig<number>['series'];
  scales: SeriesConfig<number>['scales'];
  width: number;
  height: number;
  focusedKey: any;
  setFocusedKey(focusedKey: string | null): void;
}) => {
  const { series, scales, width, height, focusedKey, setFocusedKey } = props;

  const { tooltipData, tooltipLeft, tooltipTop, tooltipOpen, showTooltip, hideTooltip } =
    useTooltip<TooltipData>();

  const { containerRef, containerBounds } = useTooltipInPortal({
    detectBounds: true,
    scroll: true
  });

  const getVoronoy = useMemo(
    () =>
      scales &&
      voronoi<Datum>({
        x: scales.x,
        y: scales.y,
        width,
        height
      }),
    [scales, width, height]
  );

  const voronoiLayout = useMemo(
    () => getVoronoy && series && getVoronoy(series.flat()),
    [getVoronoy, series]
  );

  const handleMouseOver = (event: React.PointerEvent<SVGGElement>) => {
    const point = localPoint((event.target as SVGGElement)['ownerSVGElement'] as Element, event);

    const neighborRadius = height;
    const closest = point && voronoiLayout.find(point.x, point.y, neighborRadius);

    console.log({
      point,
      closest
    });

    if (!closest) {
      hideTooltip();
      setFocusedKey(null);

      return;
    }

    if (focusedKey !== closest.data.key) {
      setFocusedKey(closest.data.key);
    }

    if (tooltipData?.key !== closest.data.key || tooltipData?.index !== closest.data.index) {
      showTooltip({
        tooltipLeft: closest[0] + containerBounds.left,
        tooltipTop: closest[1] + containerBounds.top,
        tooltipData: closest.data as TooltipData
      });
    }
  };

  const handleMouseLeave = () => {
    setFocusedKey(null);
    hideTooltip();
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
