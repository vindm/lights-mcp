import React from 'react';
import { AxisSettingsCheckbox } from '#/src/components/visualizations/Chart/settings/AxisSettingsCheckbox';
import {
  AxisDecl,
  AxisDeclSettingsControlConfig
} from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import {
  AdBreakdownChartSettingsModel,
  AxisScaleType
} from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';

export const AxisScaleControl: React.FC<{
  axis?: AxisAssignment;
  type?: AxisAssignmentGroup;
  settingsModel: AdBreakdownChartSettingsModel;
}> = (props) => {
  const { axis = AxisAssignment.Y, type = 0, settingsModel } = props;
  const { modelValue, config } = settingsModel;

  const vizConfig: AxisDecl = config.axes[axis] ?? {};
  const settingDecl = vizConfig?.settings;
  const controlDecl = (
    settingDecl?.scale === true ? {} : settingDecl?.scale
  ) as AxisDeclSettingsControlConfig;

  if (!controlDecl) {
    return null;
  }

  const { keys = [], scale } = modelValue[axis][type];

  return (
    <AxisSettingsCheckbox
      size={'sm'}
      tip={[
        "Change the chart's scale to logarithmic, which is useful for visualizing data with a wide range of values.",
        'This helps in better understanding the relative differences between smaller and larger values.'
      ]}
      isSelected={scale === AxisScaleType.LOG}
      isDisabled={!settingDecl?.keys?.value && !keys.length}
      onChange={(val) => {
        settingsModel.handleAxisSettingsChange(axis, type, {
          scale: val ? AxisScaleType.LOG : AxisScaleType.LINEAR
        });
      }}
    >
      Use logarithmic scale
    </AxisSettingsCheckbox>
  );
};
