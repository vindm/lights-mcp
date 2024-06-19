import React, { useCallback, useMemo, useState } from 'react';
import { scaleTypeOptions } from '#/src/components/visualizations/Chart/settings/scaleTypeOptions';
import { getVisualizationAxisColumns } from '#/src/hooks/AdBreakdownModel/visualization/axisColumns';
import { createAxisKeyOptions } from '#/src/hooks/AdBreakdownModel/visualization/createAxisKeyOptions';
import { buildAxisConfig } from '#/src/hooks/AdBreakdownModel/visualization/initVisualizationConfig';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import {
  AdBreakdownChartSettingsModel,
  AxisConfig,
  SeriesAxisConfig,
  XAxisConfig,
  YAxisConfig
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
  setVisualizationColumns: AdBreakdownModel['setVisualizationColumns'];
}): AdBreakdownChartSettingsModel => {
  const { visualization, selectedVisualization, modelFieldsMap, setVisualizationConfig } = props;
  const { config = {} as AxisConfig, columns } = visualization;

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

  const handleAxisConfigChange = useCallback(
    (type: AxisAssignment, visualizationsConfig: Partial<AxisConfig>) => {
      handleVisualizationConfigChange((prev) => ({
        ...prev,
        [type]: {
          ...(prev[type] || {}),
          ...visualizationsConfig
        }
      }));
    },
    [handleVisualizationConfigChange]
  );

  const handleSeriesAxisConfigChange = useCallback(
    (type: AxisAssignmentGroup, axisConfig: Partial<SeriesAxisConfig>) => {
      return handleAxisConfigChange(AxisAssignment.SERIES, {
        [type]: {
          ...(config[AxisAssignment.SERIES]?.[type] || {}),
          ...axisConfig
        }
      });
    },
    [handleAxisConfigChange, config]
  );

  const handleSeriesAxisKeysChange = useCallback(
    (type: AxisAssignmentGroup, keys: SeriesAxisConfig['keys'] = []) => {
      handleSeriesAxisConfigChange(type, {
        keys: Array.from(keys).sort((a, b) =>
          seriesKeyOptions.findIndex((opt) => opt.value === a) >
          seriesKeyOptions.findIndex((opt) => opt.value === b)
            ? 1
            : -1
        ),
        guidelines: !keys.length ? false : config[AxisAssignment.SERIES][type].guidelines
      });
    },
    [handleSeriesAxisConfigChange, seriesKeyOptions, config]
  );

  const handleSeriesAxisThumbnailsChange = useCallback(
    (type: AxisAssignmentGroup, thumbnails: SeriesAxisConfig['thumbnails']) =>
      handleSeriesAxisConfigChange(type, {
        thumbnails
      }),
    [handleSeriesAxisConfigChange]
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
      const nextConfig = Object.entries(config[AxisAssignment.Y]).reduce<
        AxisConfig[AxisAssignment.Y]
      >((acc, [axisAssignment, axisConfig]) => {
        const updatedKeys =
          Number(axisAssignment) === type
            ? Array.from(keys).sort((a, b) =>
                yKeyOptions.findIndex((opt) => opt.value === a) >
                yKeyOptions.findIndex((opt) => opt.value === b)
                  ? 1
                  : -1
              )
            : axisConfig.keys?.filter((key) => !keys?.includes(key));

        return Number(axisAssignment) === type || Number(axisAssignment) < 2 || updatedKeys?.length
          ? {
              ...acc,
              [Number(axisAssignment)]: {
                ...axisConfig,
                keys: updatedKeys,
                guidelines: !updatedKeys?.length ? false : axisConfig.guidelines
              }
            }
          : acc;
      }, {});

      const yAxisConfig = buildAxisConfig({
        axis: AxisAssignment.Y,
        axisConfig: nextConfig,
        columns: yColumns,
        modelFieldsMap,
        visualizationType: selectedVisualization
      });

      handleVisualizationConfigChange((prev) => ({
        ...prev,
        [AxisAssignment.Y]: yAxisConfig
      }));
    },
    [handleVisualizationConfigChange, yColumns, config, modelFieldsMap, selectedVisualization]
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
      handleYAxisConfigChange,

      xAxisKeyOptions: xKeyOptions,
      xAxisScaleOptions: scaleTypeOptions,
      handleXAxisKeysChange,
      handleXAxisScaleChange,
      handleXAxisGuidelinesChange,
      handleXAxisThumbnailsChange,
      handleXAxisConfigChange,

      seriesAxisKeyOptions: seriesKeyOptions,
      handleSeriesAxisKeysChange,
      handleSeriesAxisThumbnailsChange,

      handleAxisConfigChange,
      handleVisualizationConfigChange
    }),
    [
      config,
      selectedVisualization,
      yKeyOptions,
      xKeyOptions,
      seriesKeyOptions,
      handleYAxisKeysChange,
      handleYAxisScaleChange,
      handleYAxisGuidelinesChange,
      handleYAxisConfigChange,
      handleXAxisKeysChange,
      handleXAxisScaleChange,
      handleXAxisGuidelinesChange,
      handleXAxisThumbnailsChange,
      handleSeriesAxisKeysChange,
      handleSeriesAxisThumbnailsChange,
      handleXAxisConfigChange,
      handleAxisConfigChange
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
