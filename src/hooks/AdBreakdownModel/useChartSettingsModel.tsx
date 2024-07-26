import React, { useCallback, useMemo } from 'react';
import { VisualizationConfig, visualizationsConfig } from '#/src/config/visualizationsConfig';
import { getVisualizationAxisColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns';
import { buildVisualizationConfig } from '#/src/hooks/AdBreakdownModel/visualization/config/buildVisualizationConfig';
import { createAxisKeyOptions } from '#/src/hooks/AdBreakdownModel/visualization/config/createAxisKeyOptions';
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

  const vizConfig = visualizationsConfig[selectedVisualization] as VisualizationConfig;

  const yColumns = useMemo(() => getVisualizationAxisColumns(columns, AxisAssignment.Y), [columns]);
  const yKeyOptions = useMemo(
    () => createAxisKeyOptions(yColumns, modelFieldsMap, vizConfig.axes[AxisAssignment.Y].max),
    [yColumns, modelFieldsMap, vizConfig]
  );

  const xColumns = useMemo(() => getVisualizationAxisColumns(columns, AxisAssignment.X), [columns]);
  const xKeyOptions = useMemo(
    () => createAxisKeyOptions(xColumns, modelFieldsMap, vizConfig.axes[AxisAssignment.X].max),
    [xColumns, modelFieldsMap, vizConfig]
  );

  const seriesColumns = useMemo(
    () => getVisualizationAxisColumns(columns, AxisAssignment.SERIES),
    [columns]
  );
  const seriesKeyOptions = useMemo(
    () =>
      createAxisKeyOptions(
        seriesColumns,
        modelFieldsMap,
        vizConfig.axes[AxisAssignment.SERIES].max
      ),
    [seriesColumns, modelFieldsMap, vizConfig]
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
      console.time('handleVisualizationConfigChange');
      setVisualizationConfig(
        typeof visualizationConfig === 'function'
          ? visualizationConfig(config)
          : {
              ...config,
              ...visualizationConfig
            }
      );
      console.timeEnd('handleVisualizationConfigChange');
    },
    [setVisualizationConfig, config]
  );

  const handleAxisGroupConfigKeysChange = useCallback(
    (
      axis: AxisAssignment,
      type: AxisAssignmentGroup,
      value: Partial<AxisConfig[AxisAssignment][AxisAssignmentGroup]>
    ) => {
      console.time('handleAxisGroupConfigKeysChange');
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
                  keys: updatedKeys
                }
              }
            : acc;
        },
        {}
      );

      const nextAxisConfig = buildVisualizationConfig({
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
      console.timeEnd('handleAxisGroupConfigKeysChange');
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

      console.time('handleAxisGroupConfigChange');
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
      console.timeEnd('handleAxisGroupConfigChange');
    },
    [handleVisualizationConfigChange]
  );

  return useMemo<AdBreakdownChartSettingsModel>(
    () => ({
      modelValue: config,
      axesSettings,
      config: vizConfig,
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
