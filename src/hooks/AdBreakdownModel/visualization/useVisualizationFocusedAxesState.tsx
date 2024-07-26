import React, { useCallback, useState } from 'react';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';

export type VisualizationFocusedAxesKey = any | null;
export type VisualizationFocusedAxes = Partial<Record<AxisAssignment, VisualizationFocusedAxesKey>>;

export interface VisualizationFocusedAxesState {
  focusedAxisKeys: VisualizationFocusedAxes;
  focusedXAxisKey?: any;
  focusedYAxisKey?: any;
  focusedSeriesAxisKey?: any;
  setFocusedAxisKeys: React.Dispatch<React.SetStateAction<VisualizationFocusedAxes>>;

  getAxisFocusedKey(axis: AxisAssignment): VisualizationFocusedAxesKey;

  setAxisFocusedKey(axis: AxisAssignment, focusedKey: any): void;
}

export const useVisualizationFocusedAxesState = (): VisualizationFocusedAxesState => {
  const [focusedAxisKeys, setFocusedAxisKeys] = useState<VisualizationFocusedAxes>({});

  const setAxisFocusedKey = useCallback((axis: AxisAssignment, focusedKey: any) => {
    setFocusedAxisKeys((prev) => ({ ...prev, [axis]: focusedKey }));
  }, []);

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
    focusedAxisKeys,
    focusedXAxisKey,
    focusedYAxisKey,
    focusedSeriesAxisKey,
    setFocusedAxisKeys,
    getAxisFocusedKey,
    setAxisFocusedKey
  };
};
