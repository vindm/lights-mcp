import { localPoint } from '@visx/event';
import { useTooltip, useTooltipInPortal } from '@visx/tooltip';
import { voronoi } from '@visx/voronoi';
import React, { useCallback, useMemo } from 'react';
import { Datum, SeriesConfig, TooltipData } from '#/src/components/visualizations/LineChart/types';

export const hoveredCircleWidth = 18;
export const useLineChartTooltip = (props: {
  series: SeriesConfig<number>['series'];
  scales: SeriesConfig<number>['scales'];
  width: number;
  height: number;
  setFocusedKey(focusedKey: string | null): void;
}) => {
  const { series, scales, width, height, setFocusedKey } = props;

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

    const neighborRadius = 50;
    const closest = point && voronoiLayout.find(point.x, point.y, neighborRadius);

    if (!closest) {
      hideTooltip();
      setFocusedKey(null);

      return;
    }

    setFocusedKey(closest.data.key);

    showTooltip({
      tooltipLeft: closest[0] + containerBounds.left,
      tooltipTop: closest[1] + containerBounds.top,
      tooltipData: closest.data as TooltipData
    });

    const s = series.find((s) => s.key === closest.data.key);

    console.log(s[closest.data.index - 1]);
  };

  const handleMouseLeave = useCallback(() => {
    hideTooltip();
    setFocusedKey(null);
  }, []);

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
