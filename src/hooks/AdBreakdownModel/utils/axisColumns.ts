import { buildVisualizationAxisKeys } from '#/src/hooks/AdBreakdownModel/initVisualizationConfig';
import { compileRequestFields } from '#/src/hooks/AdBreakdownModel/utils/compileRequestFields';
import { getVisualizationColumns } from '#/src/hooks/AdBreakdownModel/utils/index';
import { AxisConfig, XAxisConfig, YAxisConfig } from '#/src/types/AdBreakdownChartSettingsModel';
import type {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignmentGroup
} from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { ModelField } from '#/src/types/ModelField';
import { createColumn } from './columns';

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
  modelFields?: ModelField[];
}) => {
  const {
    modelData,
    axisColumns,
    axis,
    visualizationType = modelData.config.selectedVisualization,
    modelFields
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
    modelFields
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

  return compileRequestFields(
    [
      ...visualizationColumns.filter((column) => column.axisAssignment !== axis),
      ...newAxisColumns.map((field) => createColumn(field, axis))
    ].filter(Boolean) as AdBreakdownSpecsColumn[],
    visualizationType,
    modelData.config
  );
};

export const updateVisualizationAxisConfigKeys = (
  modelData: AdBreakdownSpecs,
  columns: AdBreakdownSpecsColumn[],
  axis: AxisAssignment,
  viz: ChartType,
  modelFields?: ModelField[]
) => {
  const prevVisualizationConfig = (modelData.visualizations[viz]?.config || {}) as AxisConfig;
  const prevVisualizationAxisConfig =
    prevVisualizationConfig[axis] || ({} as YAxisConfig | XAxisConfig);

  const groupedAxisKeys = buildVisualizationAxisKeys({
    axis,
    columns,
    modelFields
  });

  const nextVisualizationConfig = {
    ...prevVisualizationConfig,
    [axis]: {
      ...prevVisualizationAxisConfig,
      ...(visualizationDeclarations[viz].axes[axis] || []).reduce(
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
  stacked?: boolean;
}): string[][] => {
  const { keys, axis1Keys, axis2Keys, modelFields, stacked } = props;

  if (!stacked) {
    return (keys || []).map((key) => [key]);
  }

  const restKeys = (keys || []).filter(
    (key) => !axis1Keys?.includes(key) && !axis2Keys?.includes(key)
  );

  const keyGroupsByFormat = groupVisualizationColumnKeysByFormat({
    keys: restKeys,
    modelFields
  });

  return [axis1Keys || [], axis2Keys || [], ...Object.values(keyGroupsByFormat)].filter(
    (group) => group?.length
  );
};

export const groupVisualizationColumnKeysByFormat = (props: {
  keys?: string[];
  modelFields?: ModelField[];
}) => {
  const { keys, modelFields } = props;

  const keyGroupsByFormat: Record<string, string[]> = (keys || []).reduce(
    (acc, key) => {
      const renderFormat = modelFields?.find((field) => field.propertyName === key)?.renderFormat;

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

export const visualizationDeclarations: Record<
  ChartType,
  {
    breakdownAxis: AxisAssignment;
    axes: Record<AxisAssignment, AxisAssignmentGroup[]>;
  }
> = {
  [ChartType.BAR]: {
    breakdownAxis: AxisAssignment.X,
    axes: {
      [AxisAssignment.Y]: [0, 1],
      [AxisAssignment.X]: [0],
      [AxisAssignment.SERIES]: [0]
    }
  },
  [ChartType.BAR_STACKED]: {
    breakdownAxis: AxisAssignment.X,
    axes: {
      [AxisAssignment.Y]: [0, 1],
      [AxisAssignment.X]: [0],
      [AxisAssignment.SERIES]: [0]
    }
  },
  [ChartType.LINE]: {
    breakdownAxis: AxisAssignment.SERIES,
    axes: {
      [AxisAssignment.Y]: [0],
      [AxisAssignment.X]: [0],
      [AxisAssignment.SERIES]: [0]
    }
  },
  [ChartType.LINE_STACKED]: {
    breakdownAxis: AxisAssignment.SERIES,
    axes: {
      [AxisAssignment.Y]: [0],
      [AxisAssignment.X]: [0],
      [AxisAssignment.SERIES]: [0]
    }
  },
  [ChartType.GALLERY]: {
    breakdownAxis: AxisAssignment.X,
    axes: {
      [AxisAssignment.Y]: [0],
      [AxisAssignment.X]: [0],
      [AxisAssignment.SERIES]: [0]
    }
  },
  [ChartType.AREA]: {
    breakdownAxis: AxisAssignment.SERIES,
    axes: {
      [AxisAssignment.Y]: [0],
      [AxisAssignment.X]: [0],
      [AxisAssignment.SERIES]: [0]
    }
  },
  [ChartType.TABLE]: {
    breakdownAxis: AxisAssignment.X,
    axes: {
      [AxisAssignment.Y]: [0],
      [AxisAssignment.X]: [0],
      [AxisAssignment.SERIES]: [0]
    }
  }
};
