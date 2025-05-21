import React, { useCallback, useState } from 'react';
import { AxisAssignment } from '#/packages/model/types/AdBreakdownModel';

export type VisualizationFocusedAxesKey = any | null;
export type VisualizationFocusedAxes = Partial<Record<AxisAssignment, VisualizationFocusedAxesKey>>;

export enum VisualizationFocusedSource {
  CHART = 'chart',
  TABLE = 'table'
}

export interface VisualizationFocusedAxesState {
  focusedAxisKeys: VisualizationFocusedAxes;
  focusedAxisSource: VisualizationFocusedSource | null;
  focusedXAxisKey?: any;
  focusedYAxisKey?: any;
  focusedSeriesAxisKey?: any;
  setFocusedAxisKeys: React.Dispatch<React.SetStateAction<VisualizationFocusedAxes>>;

  getAxisFocusedKey(axis: AxisAssignment): VisualizationFocusedAxesKey;

  setAxisFocusedKey(
    axis: AxisAssignment,
    focusedKey: any,
    opts?: { source: VisualizationFocusedSource }
  ): void;
}

export const useVisualizationFocusedAxesState = (): VisualizationFocusedAxesState => {
  const [focusedAxisKeys, setFocusedAxisKeys] = useState<VisualizationFocusedAxes>({});
  const [focusedAxisSource, setFocusedAxisSource] = useState<VisualizationFocusedSource | null>(
    null
  );

  const setAxisFocusedKey = useCallback(
    (axis: AxisAssignment, focusedKey: any, opts: { source: VisualizationFocusedSource }) => {
      setFocusedAxisKeys((prev) => ({ ...prev, [axis]: focusedKey }));
      setFocusedAxisSource(opts?.source || null);
    },
    []
  );

  const getAxisFocusedKey = useCallback(
    (axis: AxisAssignment) => {
      return focusedAxisKeys[axis] || null;
    },
    [focusedAxisKeys]
  );

  const focusedXAxisKey = getAxisFocusedKey(AxisAssignment.X);
  const focusedYAxisKey = getAxisFocusedKey(AxisAssignment.Y);
  const focusedSeriesAxisKey = getAxisFocusedKey(AxisAssignment.SERIES);

  return {
    focusedAxisSource,
    focusedAxisKeys,
    focusedXAxisKey,
    focusedYAxisKey,
    focusedSeriesAxisKey,
    setFocusedAxisKeys,
    getAxisFocusedKey,
    setAxisFocusedKey
  };
};
