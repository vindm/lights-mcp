import React, { useMemo } from 'react';
import { scaleTypeOptions } from '#/src/components/visualizations/Chart/settings/scaleTypeOptions';
import { initVisualizationConfig } from '#/src/hooks/AdBreakdownModel/initVisualizationConfig';
import { getVisualizationConfig } from '#/src/hooks/AdBreakdownModel/utils';
import { getVisualizationAxisColumns } from '#/src/hooks/AdBreakdownModel/utils/axisColumns';
import { createXAxisColumn, createYAxisColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import { createAxisKeyOptions } from '#/src/hooks/AdBreakdownModel/utils/createAxisKeyOptions';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import {
  AdBreakdownChartSettingsModel,
  AxisConfig,
  XAxisConfig,
  YAxisConfig
} from '#/src/types/AdBreakdownChartSettingsModel';
import {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsVisualization,
  AxisAssignment,
  AxisAssignmentGroup
} from '#/src/types/AdBreakdownModel';
import { getTimeBucketByRangeType } from '#/src/utils/date/getTimeBucketByRangeType';

const buildVisualization = (props): AdBreakdownSpecsVisualization => {
  const { modelData } = props;

  const visualizationType = modelData.config.selectedVisualization;

  const columns = [];
  const config = {};

  return {
    columns,
    config
  };
};

const buildLineChartVisualization = (props): AdBreakdownSpecsVisualization => {
  const { modelData } = props;
  const config = modelData.config;
  const current = modelData.visualizations.common;

  const vizConfig = current.config || {};

  const vizColumns = current?.columns || [
    ...['spend'].map(createYAxisColumn),
    createXAxisColumn({
      propertyName: 'dateStart',
      timeBucket: getTimeBucketByRangeType(config?.period, config?.timeRangeType)
    }),
    createXAxisColumn(config.breakdown)
  ];

  return {
    columns: vizColumns,
    config: vizConfig
  };
};

export const useChartSettingsModel = (props: {
  model: AdBreakdownModel;
  visualization: AdBreakdownSpecsVisualization;
}): AdBreakdownChartSettingsModel => {
  const { model, visualization } = props;
  const { data: modelFields } = useModelFieldsQuery(model.modelData.config?.adsAccountId);

  const { config = {} as AxisConfig, columns } = visualization;
  const visualizationType = model.modelData.config.selectedVisualization;

  const breakdown = model.modelData.config.breakdown;
  const includeThumbnail = model.includeThumbnail();

  const yColumns = useMemo(() => getVisualizationAxisColumns(columns, AxisAssignment.Y), [columns]);
  const yKeyOptions = useMemo(
    () => createAxisKeyOptions(yColumns, modelFields),
    [yColumns, modelFields]
  );

  const xColumns = useMemo(() => getVisualizationAxisColumns(columns, AxisAssignment.X), [columns]);
  const xKeyOptions = useMemo(
    () => createAxisKeyOptions(xColumns, modelFields),
    [xColumns, modelFields]
  );

  const modelValue = useMemo(
    () =>
      initVisualizationConfig({
        config,
        columns,
        includeThumbnail,
        modelFields,
        visualizationType,
        breakdown
      }),
    [config, columns, includeThumbnail, modelFields, visualizationType, breakdown]
  );

  console.log(modelValue);

  const handleAxisConfigChange = (
    type: AxisAssignment,
    visualizationsConfig: Partial<AxisConfig>
  ) => {
    model.setVisualizationConfig({
      ...config,
      [type]: {
        ...(config[type] || {}),
        ...visualizationsConfig
      }
    });
  };

  const handleYAxisConfigChange = (
    type: AxisAssignmentGroup,
    yAxisConfig: Partial<YAxisConfig>
  ) => {
    return handleAxisConfigChange(AxisAssignment.Y, {
      [type]: {
        ...(config[AxisAssignment.Y]?.[type] || {}),
        ...yAxisConfig
      }
    });
  };

  const handleYAxisKeysChange = (type: AxisAssignmentGroup, keys: YAxisConfig['keys'] = []) => {
    handleYAxisConfigChange(type, {
      keys: Array.from(keys).sort((a, b) =>
        yKeyOptions.findIndex((opt) => opt.value === a) >
        yKeyOptions.findIndex((opt) => opt.value === b)
          ? 1
          : -1
      ),
      guidelines: !keys.length ? false : config[AxisAssignment.Y][type].guidelines
    });
  };

  const handleYAxisScaleChange = (type: AxisAssignmentGroup, scale: YAxisConfig['scale']) =>
    handleYAxisConfigChange(type, {
      scale
    });

  const handleYAxisGuidelinesChange = (
    type: AxisAssignmentGroup,
    guidelines: YAxisConfig['guidelines']
  ) =>
    handleYAxisConfigChange(type, {
      guidelines
    });

  const handleXAxisConfigChange = (
    type: AxisAssignmentGroup,
    xAxisConfig: Partial<XAxisConfig>
  ) => {
    return handleAxisConfigChange(AxisAssignment.X, {
      [type]: {
        ...(config[AxisAssignment.X]?.[type] || {}),
        ...xAxisConfig
      }
    });
  };

  const handleXAxisKeysChange = (type: AxisAssignmentGroup, keys: XAxisConfig['keys'] = []) => {
    handleXAxisConfigChange(type, {
      keys: Array.from(keys),
      guidelines: !keys.length ? false : config[AxisAssignment.X]?.[type].guidelines
    });
  };

  const handleXAxisScaleChange = (type: AxisAssignmentGroup, scale: XAxisConfig['scale']) =>
    handleXAxisConfigChange(type, {
      scale
    });

  const handleXAxisGuidelinesChange = (
    type: AxisAssignmentGroup,
    guidelines: XAxisConfig['guidelines']
  ) =>
    handleXAxisConfigChange(type, {
      guidelines
    });

  const handleXAxisThumbnailsChange = (
    type: AxisAssignmentGroup,
    thumbnails: XAxisConfig['thumbnails']
  ) =>
    handleXAxisConfigChange(type, {
      thumbnails
    });

  return {
    modelValue,

    yAxisKeyOptions: yKeyOptions,
    yAxisScaleOptions: scaleTypeOptions,
    handleYAxisKeysChange,
    handleYAxisScaleChange,
    handleYAxisGuidelinesChange,

    xAxisKeyOptions: xKeyOptions,
    xAxisScaleOptions: scaleTypeOptions,
    handleXAxisKeysChange,
    handleXAxisScaleChange,
    handleXAxisGuidelinesChange,
    handleXAxisThumbnailsChange
  };
};
