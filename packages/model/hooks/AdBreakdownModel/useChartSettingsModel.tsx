import { useCallback, useMemo } from 'react';
import { getVisualizationAxisColumns } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns';
import { buildVisualizationConfig } from '#/packages/model/hooks/AdBreakdownModel/visualization/config/buildVisualizationConfig';
import { createAxisKeyOptions } from '#/packages/model/hooks/AdBreakdownModel/visualization/config/createAxisKeyOptions';
import {
  AdBreakdownChartSettingsModel,
  AxisConfig
} from '#/packages/model/types/AdBreakdownChartSettingsModel';
import {
  AdBreakdownModel,
  AdBreakdownSpecsVisualization,
  AxisAssignment,
  AxisAssignmentGroup
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { VisualizationConfig, visualizationsConfig } from '#/packages/model/visualizationsConfig';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';

export const useChartSettingsModel = (props: {
  selectedVisualization: ChartType;
  visualization?: AdBreakdownSpecsVisualization;
  modelFieldsMap?: ModelFieldsMap;
  setVisualizationConfig: AdBreakdownModel['setVisualizationConfig'];
}): AdBreakdownChartSettingsModel => {
  const { visualization, selectedVisualization, modelFieldsMap, setVisualizationConfig } = props;
  const { config = {}, columns = [] } = visualization || {};

  const vizConfig = visualizationsConfig?.[selectedVisualization] as VisualizationConfig;

  const yColumns = useMemo(() => getVisualizationAxisColumns(columns, AxisAssignment.Y), [columns]);

  const yKeyOptions = useMemo(
    () => createAxisKeyOptions(yColumns, modelFieldsMap, vizConfig?.axes?.[AxisAssignment.Y]?.max),
    [yColumns, modelFieldsMap, vizConfig]
  );

  const xColumns = useMemo(() => getVisualizationAxisColumns(columns, AxisAssignment.X), [columns]);
  const xKeyOptions = useMemo(
    () => createAxisKeyOptions(xColumns, modelFieldsMap, vizConfig?.axes?.[AxisAssignment.X]?.max),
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
        vizConfig?.axes?.[AxisAssignment.SERIES]?.max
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
      setVisualizationConfig(
        typeof visualizationConfig === 'function'
          ? // Suppressing error that config could be an empty object
            visualizationConfig(config as AxisConfig)
          : {
              ...(config as AxisConfig),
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
      const axisConfig = (config as unknown as AxisConfig)[axis] || {};
      const { columns, keyOptions } = axesSettings[axis];

      const { keys = [], ...restValue } = value;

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
    [handleVisualizationConfigChange, handleAxisGroupConfigKeysChange]
  );

  return useMemo<AdBreakdownChartSettingsModel>(
    () => ({
      modelValue: config as unknown as AxisConfig,
      axesSettings,
      config: vizConfig,
      handleAxisSettingsChange: handleAxisGroupConfigChange,
      handleVisualizationConfigChange
    }),
    [config, axesSettings, vizConfig, handleAxisGroupConfigChange, handleVisualizationConfigChange]
  );
};
