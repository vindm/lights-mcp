import { useTooltip } from '@visx/tooltip';
import { voronoi } from '@visx/voronoi';
import React, { useCallback, useMemo, useRef } from 'react';
import { OffsetConfig } from '#/src/components/visualizations/Chart/types';
import { Datum, SeriesConfig, TooltipData } from '#/src/components/visualizations/LineChart/types';

export const hoveredCircleWidth = 20;
export const useLineChartTooltip = (props: {
  series: SeriesConfig<number>['series'];
  scales: SeriesConfig<number>['scales'];
  offset: OffsetConfig;
  width: number;
  height: number;
  setFocusedKey(focusedKey: string | null): void;
}) => {
  const { series, scales, width, height, offset, setFocusedKey } = props;

  const { tooltipData, tooltipLeft, tooltipTop, tooltipOpen, showTooltip, hideTooltip } =
    useTooltip<TooltipData>();

  const containerRef = useRef<HTMLElement | null>(null);

  const getVoronoy = useMemo(
    () =>
      scales &&
      voronoi<Datum>({
        x: scales.x,
        y: scales.y,
        width: width + offset.left,
        height: height + offset.top
      }),
    [scales, width, height, offset]
  );

  const voronoiByKey = useMemo(
    () => getVoronoy && new Map(series.map((s) => [s.key, getVoronoy(s?.flat() || [])])),
    [getVoronoy, series]
  );
  const voronoiCommon = useMemo(
    () => getVoronoy && series && getVoronoy(series.flat()),
    [getVoronoy, series]
  );

  const bounds = useRef<DOMRect | null>(null);

  const handleMouseOver = useCallback((event: React.PointerEvent<SVGElement>) => {
    bounds.current = event.currentTarget.getBoundingClientRect();
  }, []);

  const handleMouseMove = useCallback(
    (event: React.PointerEvent<SVGElement>) => {
      const rect = bounds.current as DOMRect;

      const x = 'clientX' in event && rect ? event.clientX - rect.left : 0;
      const y = 'clientY' in event && rect ? event.clientY - rect.top : 0;

      if (x < offset.left || width + offset.left - x < 0) {
        return;
      }

      const radius = height;
      const key = event.target.dataset?.['groupId'];
      const focusedVoronoiLayout = key && voronoiByKey.get(key);
      const closest = focusedVoronoiLayout?.find(x, y, radius) || voronoiCommon.find(x, y, radius);

      if (closest) {
        showTooltip({
          tooltipLeft: closest[0] + rect.left,
          tooltipTop: closest[1] + rect.top,
          tooltipData: closest.data as TooltipData
        });
        setFocusedKey(closest.data.key);
      } else {
        hideTooltip();
        setFocusedKey(null);
      }
    },
    [voronoiByKey, voronoiCommon, width, height, offset]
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
    handleMouseMove,
    handleMouseLeave
  };
};
