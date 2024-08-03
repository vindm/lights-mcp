import { useTooltip, useTooltipInPortal } from '@visx/tooltip';
import { voronoi } from '@visx/voronoi';
import React, { useCallback, useMemo } from 'react';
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

  const { containerRef, containerBounds } = useTooltipInPortal({});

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

  const voronoiByKey = useMemo(
    () => getVoronoy && new Map(series.map((s) => [s.key, getVoronoy(s?.flat() || [])])),
    [getVoronoy, series]
  );
  const voronoiCommon = useMemo(
    () => getVoronoy && series && getVoronoy(series.flat()),
    [getVoronoy, series]
  );

  const handleMouseOver = useCallback(
    (event: React.PointerEvent<SVGElement>) => {
      const x = 'clientX' in event ? event.clientX - containerBounds.left : 0;
      const y = 'clientY' in event ? event.clientY - containerBounds.top : 0;

      const key = event.target.dataset?.['groupId'];
      const focusedVoronoiLayout = key && voronoiByKey.get(key);
      const closest = focusedVoronoiLayout?.find(x, y, height) || voronoiCommon.find(x, y, height);

      if (closest) {
        showTooltip({
          tooltipLeft: closest[0] + containerBounds.left,
          tooltipTop: closest[1] + containerBounds.top,
          tooltipData: closest.data as TooltipData
        });
        setFocusedKey(closest.data.key);
      } else {
        hideTooltip();
        setFocusedKey(null);
      }
    },
    [voronoiByKey, voronoiCommon, height, containerBounds]
  );

  const handleMouseLeave = useCallback(() => {
    hideTooltip();
    setFocusedKey(null);
  }, [setFocusedKey]);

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
