import React, { useCallback, useMemo, useState } from 'react';
import { scaleTypeOptions } from '#/src/components/visualizations/Chart/settings/scaleTypeOptions';
import { getVisualizationAxisColumns } from '#/src/hooks/AdBreakdownModel/visualization/axisColumns';
import { createAxisKeyOptions } from '#/src/hooks/AdBreakdownModel/visualization/createAxisKeyOptions';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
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
import { ChartType } from '#/src/types/ChartType';

export const useChartSettingsModel = (props: {
  selectedVisualization: ChartType;
  visualization: AdBreakdownSpecsVisualization;
  adsAccountId: AdBreakdownSpecs['config']['adsAccountId'];
  setVisualizationConfig: AdBreakdownModel['setVisualizationConfig'];
}): AdBreakdownChartSettingsModel => {
  const { visualization, selectedVisualization, adsAccountId, setVisualizationConfig } = props;
  const { config = {} as AxisConfig, columns } = visualization;

  const { data: modelFields } = useModelFieldsQuery(adsAccountId);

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

  const handleAxisConfigChange = useCallback(
    (type: AxisAssignment, visualizationsConfig: Partial<AxisConfig>) => {
      setVisualizationConfig({
        ...config,
        [type]: {
          ...(config[type] || {}),
          ...visualizationsConfig
        }
      });
    },
    [setVisualizationConfig, config]
  );

  const handleYAxisConfigChange = useCallback(
    (type: AxisAssignmentGroup, yAxisConfig: Partial<YAxisConfig>) => {
      return handleAxisConfigChange(AxisAssignment.Y, {
        [type]: {
          ...(config[AxisAssignment.Y]?.[type] || {}),
          ...yAxisConfig
        }
      });
    },
    [handleAxisConfigChange, config]
  );

  const handleYAxisKeysChange = useCallback(
    (type: AxisAssignmentGroup, keys: YAxisConfig['keys'] = []) => {
      handleYAxisConfigChange(type, {
        keys: Array.from(keys).sort((a, b) =>
          yKeyOptions.findIndex((opt) => opt.value === a) >
          yKeyOptions.findIndex((opt) => opt.value === b)
            ? 1
            : -1
        ),
        guidelines: !keys.length ? false : config[AxisAssignment.Y][type].guidelines
      });
    },
    [handleYAxisConfigChange, yKeyOptions, config]
  );

  const handleYAxisScaleChange = useCallback(
    (type: AxisAssignmentGroup, scale: YAxisConfig['scale']) =>
      handleYAxisConfigChange(type, {
        scale
      }),
    [handleYAxisConfigChange]
  );

  const handleYAxisGuidelinesChange = useCallback(
    (type: AxisAssignmentGroup, guidelines: YAxisConfig['guidelines']) =>
      handleYAxisConfigChange(type, {
        guidelines
      }),
    [handleYAxisConfigChange]
  );

  const handleXAxisConfigChange = useCallback(
    (type: AxisAssignmentGroup, xAxisConfig: Partial<XAxisConfig>) => {
      return handleAxisConfigChange(AxisAssignment.X, {
        [type]: {
          ...(config[AxisAssignment.X]?.[type] || {}),
          ...xAxisConfig
        }
      });
    },
    [handleAxisConfigChange, config]
  );

  const handleXAxisKeysChange = useCallback(
    (type: AxisAssignmentGroup, keys: XAxisConfig['keys'] = []) => {
      handleXAxisConfigChange(type, {
        keys: Array.from(keys),
        guidelines: !keys.length ? false : config[AxisAssignment.X]?.[type].guidelines
      });
    },
    [handleXAxisConfigChange, config]
  );

  const handleXAxisScaleChange = useCallback(
    (type: AxisAssignmentGroup, scale: XAxisConfig['scale']) =>
      handleXAxisConfigChange(type, {
        scale
      }),
    [handleXAxisConfigChange]
  );

  const handleXAxisGuidelinesChange = useCallback(
    (type: AxisAssignmentGroup, guidelines: XAxisConfig['guidelines']) =>
      handleXAxisConfigChange(type, {
        guidelines
      }),
    [handleXAxisConfigChange]
  );

  const handleXAxisThumbnailsChange = useCallback(
    (type: AxisAssignmentGroup, thumbnails: XAxisConfig['thumbnails']) =>
      handleXAxisConfigChange(type, {
        thumbnails
      }),
    [handleXAxisConfigChange]
  );

  return useMemo(
    () => ({
      modelValue: config,
      config: visualizationConfigs[selectedVisualization],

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
    }),
    [
      config,
      selectedVisualization,
      yKeyOptions,
      xKeyOptions,
      handleYAxisKeysChange,
      handleYAxisScaleChange,
      handleYAxisGuidelinesChange,
      handleXAxisKeysChange,
      handleXAxisScaleChange,
      handleXAxisGuidelinesChange,
      handleXAxisThumbnailsChange
    ]
  );
};

export type VisualizationFocusedAxesKey = any | null;
export type VisualizationFocusedAxes = Partial<Record<AxisAssignment, VisualizationFocusedAxesKey>>;

export interface VisualizationFocusedAxesState {
  focusedAxisKeys: VisualizationFocusedAxes;
  setFocusedAxisKeys: React.Dispatch<React.SetStateAction<VisualizationFocusedAxes>>;
  getAxisFocusedKey(axis: AxisAssignment): VisualizationFocusedAxesKey;
  setAxisFocusedKey(axis: AxisAssignment, focusedKey: any): void;
  disableToolTip: boolean;
  setDisableToolTip: React.Dispatch<React.SetStateAction<boolean>>;
}

export const useVisualizationFocusedAxesState = (): VisualizationFocusedAxesState => {
  const [disableToolTip, setDisableToolTip] = useState(false);
  const [focusedAxisKeys, setFocusedAxisKeys] = useState<VisualizationFocusedAxes>({});

  const setAxisFocusedKey = useCallback((axis: AxisAssignment, focusedKey: any) => {
    setFocusedAxisKeys((prev) => ({ ...prev, [axis]: focusedKey }));
  }, []);

  const getAxisFocusedKey = useCallback(
    (axis: AxisAssignment) => {
      return focusedAxisKeys[axis];
    },
    [focusedAxisKeys]
  );

  return {
    focusedAxisKeys,
    setFocusedAxisKeys,
    getAxisFocusedKey,
    setAxisFocusedKey,
    disableToolTip,
    setDisableToolTip
  };
};
