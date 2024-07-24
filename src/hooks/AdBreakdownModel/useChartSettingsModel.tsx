import React, { useCallback, useMemo, useState } from 'react';
import { getVisualizationAxisColumns } from '#/src/hooks/AdBreakdownModel/visualization/axisColumns';
import { createAxisKeyOptions } from '#/src/hooks/AdBreakdownModel/visualization/createAxisKeyOptions';
import { buildAxisConfig } from '#/src/hooks/AdBreakdownModel/visualization/initVisualizationConfig';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import {
  AdBreakdownChartSettingsModel,
  AxisConfig
} from '#/src/types/AdBreakdownChartSettingsModel';
import {
  AdBreakdownModel,
  AdBreakdownSpecsVisualization,
  AxisAssignment,
  AxisAssignmentGroup
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const useChartSettingsModel = (props: {
  selectedVisualization: ChartType;
  visualization: AdBreakdownSpecsVisualization;
  modelFieldsMap?: ModelFieldsMap;
  setVisualizationConfig: AdBreakdownModel['setVisualizationConfig'];
}): AdBreakdownChartSettingsModel => {
  const { visualization, selectedVisualization, modelFieldsMap, setVisualizationConfig } = props;
  const { config = {} as AxisConfig, columns = [] } = visualization || {};

  const yColumns = useMemo(() => getVisualizationAxisColumns(columns, AxisAssignment.Y), [columns]);
  const yKeyOptions = useMemo(
    () => createAxisKeyOptions(yColumns, modelFieldsMap),
    [yColumns, modelFieldsMap]
  );

  const xColumns = useMemo(() => getVisualizationAxisColumns(columns, AxisAssignment.X), [columns]);
  const xKeyOptions = useMemo(
    () => createAxisKeyOptions(xColumns, modelFieldsMap),
    [xColumns, modelFieldsMap]
  );

  const seriesColumns = useMemo(
    () => getVisualizationAxisColumns(columns, AxisAssignment.SERIES),
    [columns]
  );
  const seriesKeyOptions = useMemo(
    () => createAxisKeyOptions(seriesColumns, modelFieldsMap),
    [seriesColumns, modelFieldsMap]
  );

  const axesSettings = useMemo(
    () => ({
      [AxisAssignment.Y]: {
        columns: yColumns,
        keyOptions: yKeyOptions
      },
      [AxisAssignment.X]: {
        columns: xColumns,
        keyOptions: xKeyOptions
      },
      [AxisAssignment.SERIES]: {
        columns: seriesColumns,
        keyOptions: seriesKeyOptions
      }
    }),
    [yColumns, yKeyOptions, xColumns, xKeyOptions, seriesColumns, seriesKeyOptions]
  );

  const handleVisualizationConfigChange = useCallback(
    (
      visualizationConfig:
        | Partial<AdBreakdownSpecsVisualization['config']>
        | ((
            prev: AdBreakdownSpecsVisualization['config']
          ) => AdBreakdownSpecsVisualization['config'])
    ) => {
      setVisualizationConfig(
        typeof visualizationConfig === 'function'
          ? visualizationConfig(config)
          : {
              ...config,
              ...visualizationConfig
            }
      );
    },
    [setVisualizationConfig, config]
  );

  const handleAxisGroupConfigKeysChange = useCallback(
    (
      axis: AxisAssignment,
      type: AxisAssignmentGroup,
      value: Partial<AxisConfig[AxisAssignment][AxisAssignmentGroup]>
    ) => {
      const axisConfig = config[axis];
      const { columns, keyOptions } = axesSettings[axis];

      const { keys = [], guidelines, ...restValue } = value;

      const normalizedKeys = Array.from(keys).sort((a, b) =>
        keyOptions.findIndex((opt) => opt.value === a) >
        keyOptions.findIndex((opt) => opt.value === b)
          ? 1
          : -1
      );

      const nextConfig = Object.entries(axisConfig).reduce<AxisConfig[AxisAssignment]>(
        (acc, [key, axisConfig]) => {
          const axisAssignmentGroup = Number(key);

          const updatedKeys =
            axisAssignmentGroup === type
              ? normalizedKeys
              : axisConfig.keys?.filter((key) => !keys?.includes(key));

          const empty = !updatedKeys?.length;
          const allowEmpty = axisAssignmentGroup === type || axisAssignmentGroup < 2;

          return allowEmpty || !empty
            ? {
                ...acc,
                [axisAssignmentGroup]: {
                  ...axisConfig,
                  ...restValue,
                  keys: updatedKeys,
                  guidelines: !updatedKeys?.length ? false : (guidelines ?? axisConfig.guidelines)
                }
              }
            : acc;
        },
        {}
      );

      const nextAxisConfig = buildAxisConfig({
        axis,
        axisConfig: nextConfig,
        columns,
        modelFieldsMap,
        visualizationType: selectedVisualization
      });

      handleVisualizationConfigChange((prev) => ({
        ...prev,
        [axis]: nextAxisConfig
      }));
    },
    [axesSettings, config, modelFieldsMap, selectedVisualization, handleVisualizationConfigChange]
  );

  const handleAxisGroupConfigChange = useCallback(
    (
      axis: AxisAssignment,
      type: AxisAssignmentGroup,
      value: Partial<AxisConfig[AxisAssignment][AxisAssignmentGroup]>
    ) => {
      if (value.keys) {
        return handleAxisGroupConfigKeysChange(axis, type, value);
      }

      handleVisualizationConfigChange((prev) => ({
        ...prev,
        [axis]: {
          ...(prev[axis] || {}),
          [type]: {
            ...(prev[axis]?.[type] || {}),
            ...(value || {})
          }
        }
      }));
    },
    [handleVisualizationConfigChange]
  );

  return useMemo<AdBreakdownChartSettingsModel>(
    () => ({
      modelValue: config,
      config: visualizationConfigs[selectedVisualization],
      axesSettings,
      handleAxisSettingsChange: handleAxisGroupConfigChange,
      handleVisualizationConfigChange
    }),
    [
      config,
      selectedVisualization,
      axesSettings,
      handleAxisGroupConfigChange,
      handleVisualizationConfigChange
    ]
  );
};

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
