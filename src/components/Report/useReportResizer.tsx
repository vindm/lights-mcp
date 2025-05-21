import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AdBreakdownSpecsLayoutMode } from '#/packages/model/types/AdBreakdownModel';
import { useResizableElement } from '#/packages/ui';

export const useReportResizer = (props) => {
  const { value, onChange } = props;

  const hideValue = 200;
  const showValue = 50;

  const wrapRef = useRef(null);

  const layoutMode = value.layoutMode || value.mode || AdBreakdownSpecsLayoutMode.FULL;

  const handleChartSizeChange = useCallback(
    (chartSize: number) => {
      if (layoutMode === AdBreakdownSpecsLayoutMode.FULL) {
        onChange({
          mode: layoutMode,
          chartSize: Math.round(chartSize)
        });
      }
    },
    [onChange, layoutMode]
  );

  const {
    ref,
    handlerRef,
    staticValue: staticChartHeight,
    value: chartHeight = staticChartHeight,
    setValue: setChartHeight,
    isResizing,
    handleHandlerPointerDown
  } = useResizableElement({
    direction: 'bottom',
    orientation: 'vertical',
    hideValue,
    showValue,
    minValue: 0,
    defaultValue:
      layoutMode === AdBreakdownSpecsLayoutMode.FULL
        ? value.chartSize
        : layoutMode === AdBreakdownSpecsLayoutMode.TABLE
          ? 0
          : undefined,
    maxValue: 1200,
    offset: -24,
    onChange: handleChartSizeChange
  });

  const setFullMode = useCallback(
    (chartSize = 420) => {
      onChange({ chartSize, mode: AdBreakdownSpecsLayoutMode.FULL });
    },
    [onChange]
  );

  const setTableMode = useCallback(() => {
    onChange({ chartSize: 0, mode: AdBreakdownSpecsLayoutMode.TABLE });
  }, [onChange]);

  const setChartMode = useCallback(() => {
    onChange({ chartSize: chartHeight || 420, mode: AdBreakdownSpecsLayoutMode.CHART });
  }, [onChange, chartHeight]);

  useEffect(() => {
    if (staticChartHeight < hideValue) {
      if (layoutMode === AdBreakdownSpecsLayoutMode.FULL) {
        setTableMode();
      }
    } else if (layoutMode === AdBreakdownSpecsLayoutMode.TABLE && staticChartHeight > showValue) {
      setFullMode(Math.max(staticChartHeight, showValue));
    }
  }, [staticChartHeight, showValue, hideValue]);

  useLayoutEffect(() => {
    if (layoutMode === AdBreakdownSpecsLayoutMode.CHART) {
      const ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const cr = entry.contentRect;

          if (cr.height) {
            setChartHeight(Math.min(1200, Math.max(cr.height, 300)));
          }
        }
      });

      ro.observe(ref.current?.parentNode);

      return () => ro.disconnect();
    }
  }, [layoutMode]);

  const opacityByHeight =
    staticChartHeight === 0
      ? chartHeight > showValue
        ? 1
        : chartHeight / showValue
      : chartHeight > hideValue
        ? 1
        : chartHeight / hideValue;

  return {
    ref,
    wrapRef,
    handlerRef,
    isResizing,
    layoutMode,
    chartHeight,
    staticChartHeight,
    opacityByHeight,
    setFullMode,
    setTableMode,
    setChartMode,
    handleHandlerPointerDown
  };
};
