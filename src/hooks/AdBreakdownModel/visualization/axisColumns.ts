import {
  getVisualizationColumns,
  getVisualizationConfig
} from '#/src/hooks/AdBreakdownModel/utils';
import { buildVisualizationAxisKeys } from '#/src/hooks/AdBreakdownModel/visualization/initVisualizationConfig';
import { visualizationDeclarations } from '#/src/hooks/AdBreakdownModel/visualization/visualizationDeclarations';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { AxisConfig, XAxisConfig, YAxisConfig } from '#/src/types/AdBreakdownChartSettingsModel';
import type { AdBreakdownSpecs, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { ModelField } from '#/src/types/ModelField';
import { createColumn } from '../utils/columns';

export const getVisualizationAxisColumns = (
  columns: AdBreakdownSpecsColumn[],
  axis: AxisAssignment
) => {
  return (columns || []).filter((column) => column.axisAssignment === axis);
};

export const updateVisualizationAxisColumns = (props: {
  modelData: AdBreakdownSpecs;
  axisColumns: (AdBreakdownSpecsColumn | string)[];
  axis: AxisAssignment;
  visualizationType?: ChartType;
  modelFieldsMap?: ModelFieldsMap;
}) => {
  const {
    modelData,
    axisColumns,
    axis,
    visualizationType = modelData.config.selectedVisualization,
    modelFieldsMap
  } = props;

  const nextVisualizationColumns = setVisualizationAxisColumns(
    modelData,
    axisColumns,
    axis,
    visualizationType
  );

  const nextVisualizationConfig = updateVisualizationAxisConfigKeys(
    modelData,
    nextVisualizationColumns,
    axis,
    visualizationType,
    modelFieldsMap
  );

  return {
    columns: nextVisualizationColumns,
    config: nextVisualizationConfig
  };
};

export const setVisualizationAxisColumns = (
  modelData: AdBreakdownSpecs,
  newAxisColumns: (AdBreakdownSpecsColumn | string)[],
  axis: AxisAssignment,
  visualizationType: ChartType
): AdBreakdownSpecsColumn[] => {
  const visualizationColumns = getVisualizationColumns(modelData, visualizationType);

  return [
    ...visualizationColumns.filter((column) => column.axisAssignment !== axis),
    ...newAxisColumns.map((field) => createColumn(field, axis))
  ].filter(Boolean) as AdBreakdownSpecsColumn[];
};

export const updateVisualizationAxisConfigKeys = (
  modelData: AdBreakdownSpecs,
  columns: AdBreakdownSpecsColumn[],
  axis: AxisAssignment,
  viz: ChartType,
  modelFieldsMap?: ModelFieldsMap
) => {
  const prevVisualizationConfig = getVisualizationConfig(modelData, viz).config as AxisConfig;
  const prevVisualizationAxisConfig =
    prevVisualizationConfig[axis] || ({} as YAxisConfig | XAxisConfig);

  const groupedAxisKeys = buildVisualizationAxisKeys({
    axis,
    columns,
    modelFieldsMap
  });

  const nextVisualizationConfig = {
    ...prevVisualizationConfig,
    [axis]: {
      ...prevVisualizationAxisConfig,
      ...(visualizationDeclarations[viz].axes[axis].sides || []).reduce(
        (acc, group) => ({
          ...acc,
          [group]: {
            ...prevVisualizationAxisConfig[group],
            keys: groupedAxisKeys[group]
          }
        }),
        {}
      )
    }
  };

  return nextVisualizationConfig;
};

export const getVisualizationColumnKeyGroups = (props: {
  keys?: string[];
  axis1Keys?: string[];
  axis2Keys?: string[];
  modelFields?: ModelField[];
  modelFieldsMap?: ModelFieldsMap;
  stacked?: boolean;
}): string[][] => {
  const { keys, axis1Keys, axis2Keys, modelFieldsMap, stacked } = props;

  if (!stacked) {
    return (keys || []).map((key) => [key]);
  }

  const restKeys = (keys || []).filter(
    (key) => !axis1Keys?.includes(key) && !axis2Keys?.includes(key)
  );

  const keyGroupsByFormat = groupVisualizationColumnKeysByFormat({
    keys: restKeys,
    modelFieldsMap
  });

  return [axis1Keys || [], axis2Keys || [], ...Object.values(keyGroupsByFormat)].filter(
    (group) => group?.length
  );
};

export const groupVisualizationColumnKeysByFormat = (props: {
  keys?: string[];
  modelFieldsMap?: ModelFieldsMap;
}) => {
  const { keys, modelFieldsMap } = props;

  const keyGroupsByFormat: Record<string, string[]> = (keys || []).reduce(
    (acc, key) => {
      const renderFormat = modelFieldsMap?.get(key)?.renderFormat;

      return renderFormat
        ? {
            ...acc,
            [renderFormat]: [...(acc[renderFormat] || []), key]
          }
        : acc;
    },
    {} as Record<string, string[]>
  );

  return keyGroupsByFormat;
};
