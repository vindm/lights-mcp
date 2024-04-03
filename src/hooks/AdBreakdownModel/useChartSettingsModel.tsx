import React, { useMemo } from 'react';
import { createAxisKeyOptions } from '#/src/components/visualizations/Chart/settings/createAxisKeyOptions';
import { scaleTypeOptions } from '#/src/components/visualizations/Chart/settings/scaleTypeOptions';
import { initAxisSettingsModelValue } from '#/src/hooks/AdBreakdownModel/initAxisSettingsModelValue';
import { getVisualizationConfig } from '#/src/hooks/AdBreakdownModel/utils';
import { getAxisColumns } from '#/src/hooks/AdBreakdownModel/utils/axisColumns';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import {
  AdBreakdownChartSettingsModel,
  AxisConfig,
  AxisType,
  XAxisConfig,
  XAxisType,
  YAxisConfig,
  YAxisType
} from '#/src/types/AdBreakdownChartSettingsModel';
import { AdBreakdownModel, AxisAssignment } from '#/src/types/AdBreakdownModel';

//
// const createChartSettingsModel = (setValue) => {
//   const handleAxisConfigChange = (
//     type: AxisType,
//     axesConfig:
//       | Partial<XAxisConfig | YAxisConfig>
//       | ((prev: AxisConfig[AxisType.X] | AxisConfig[AxisType.Y]) => Partial<XAxisConfig | YAxisConfig>)
//   ) => {
//     setValue((config) => ({
//       ...config,
//       [type]: {
//         ...(config[type] || {}),
//         ...(typeof axesConfig === 'function' ? axesConfig(config[type] || {}) : axesConfig)
//       }
//     }));
//   };
//
//   const handleYAxisConfigChange = (type: YAxisType, yAxisConfig: Partial<YAxisConfig>) => {
//     return handleAxisConfigChange(AxisType.Y, (config) => ({
//       [type]: {
//         ...(config[type] || {}),
//         ...yAxisConfig
//       }
//     }));
//   };
//
//   const handleYAxisKeysChange = (type: YAxisType, keys: YAxisConfig['keys'] = []) => {
//     handleYAxisConfigChange(type, {
//       keys: Array.from(keys),
//       ...(!keys.length ? { guidelines: false } : {})
//     });
//   };
//
//   const handleYAxisScaleChange = (type: YAxisType, scale: YAxisConfig['scale']) =>
//     handleYAxisConfigChange(type, {
//       scale
//     });
//
//   const handleYAxisGuidelinesChange = (type: YAxisType, guidelines: YAxisConfig['guidelines']) =>
//     handleYAxisConfigChange(type, {
//       guidelines
//     });
//
//   const handleXAxisConfigChange = (type: XAxisType, xAxisConfig: Partial<XAxisConfig>) => {
//     return handleAxisConfigChange(AxisType.X, {
//       [type]: {
//         ...(config[AxisType.X]?.[type] || {}),
//         ...xAxisConfig
//       }
//     });
//   };
//
//   const handleXAxisKeysChange = (type: XAxisType, keys: XAxisConfig['keys'] = []) => {
//     handleXAxisConfigChange(type, {
//       keys: Array.from(keys),
//       guidelines: !keys.length ? false : config.xAxis[type].guidelines
//     });
//   };
//
//   const handleXAxisScaleChange = (type: XAxisType, scale: XAxisConfig['scale']) =>
//     handleXAxisConfigChange(type, {
//       scale
//     });
//
//   const handleXAxisGuidelinesChange = (type: XAxisType, guidelines: XAxisConfig['guidelines']) =>
//     handleXAxisConfigChange(type, {
//       guidelines
//     });
//
//   const handleXAxisThumbnailsChange = (type: XAxisType, thumbnails: XAxisConfig['thumbnails']) =>
//     handleXAxisConfigChange(type, {
//       thumbnails
//     });
//
//   return {
//     handleYAxisKeysChange,
//     handleYAxisScaleChange,
//     handleYAxisGuidelinesChange,
//
//     handleXAxisKeysChange,
//     handleXAxisScaleChange,
//     handleXAxisGuidelinesChange,
//     handleXAxisThumbnailsChange
//   };
// };

export const useChartSettingsModel = (props: {
  model: AdBreakdownModel;
}): AdBreakdownChartSettingsModel => {
  const { model } = props;
  const { data: modelFields } = useModelFieldsQuery(model.modelData.config?.adsAccountId);

  const { config = {} as AxisConfig, columns } = getVisualizationConfig(model.modelData);

  const includeThumbnail = model.includeThumbnail();

  const yColumns = useMemo(() => getAxisColumns(columns, AxisAssignment.Y), [columns]);
  const yKeyOptions = useMemo(
    () => createAxisKeyOptions(yColumns, modelFields),
    [yColumns, modelFields]
  );

  const xColumns = useMemo(() => getAxisColumns(columns, AxisAssignment.X), [columns]);
  const xKeyOptions = useMemo(
    () => createAxisKeyOptions(xColumns, modelFields),
    [xColumns, modelFields]
  );

  const modelValue = useMemo(
    () =>
      initAxisSettingsModelValue({
        config,
        yKeyOptions,
        xKeyOptions,
        includeThumbnail
      }),
    [config, yKeyOptions, xKeyOptions, includeThumbnail]
  );

  const handleAxisConfigChange = (type: AxisType, visualizationsConfig: Partial<AxisConfig>) => {
    model.setVisualizationsConfig({
      ...config,
      [type]: {
        ...(config[type] || {}),
        ...visualizationsConfig
      }
    });
  };

  const handleYAxisConfigChange = (type: YAxisType, yAxisConfig: Partial<YAxisConfig>) => {
    return handleAxisConfigChange(AxisType.Y, {
      [type]: {
        ...(config[AxisType.Y]?.[type] || {}),
        ...yAxisConfig
      }
    });
  };

  const handleYAxisKeysChange = (type: YAxisType, keys: YAxisConfig['keys'] = []) => {
    handleYAxisConfigChange(type, {
      keys: Array.from(keys).sort((a, b) =>
        yKeyOptions.findIndex((opt) => opt.value === a) >
        yKeyOptions.findIndex((opt) => opt.value === b)
          ? 1
          : -1
      ),
      guidelines: !keys.length ? false : config.yAxis[type].guidelines
    });
  };

  const handleYAxisScaleChange = (type: YAxisType, scale: YAxisConfig['scale']) =>
    handleYAxisConfigChange(type, {
      scale
    });

  const handleYAxisGuidelinesChange = (type: YAxisType, guidelines: YAxisConfig['guidelines']) =>
    handleYAxisConfigChange(type, {
      guidelines
    });

  const handleXAxisConfigChange = (type: XAxisType, xAxisConfig: Partial<XAxisConfig>) => {
    return handleAxisConfigChange(AxisType.X, {
      [type]: {
        ...(config[AxisType.X]?.[type] || {}),
        ...xAxisConfig
      }
    });
  };

  const handleXAxisKeysChange = (type: XAxisType, keys: XAxisConfig['keys'] = []) => {
    handleXAxisConfigChange(type, {
      keys: Array.from(keys),
      guidelines: !keys.length ? false : config.xAxis[type].guidelines
    });
  };

  const handleXAxisScaleChange = (type: XAxisType, scale: XAxisConfig['scale']) =>
    handleXAxisConfigChange(type, {
      scale
    });

  const handleXAxisGuidelinesChange = (type: XAxisType, guidelines: XAxisConfig['guidelines']) =>
    handleXAxisConfigChange(type, {
      guidelines
    });

  const handleXAxisThumbnailsChange = (type: XAxisType, thumbnails: XAxisConfig['thumbnails']) =>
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
