import React from 'react';
import {
  AdBreakdownChartSettingsModel,
  AxisScaleType
} from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, AxisAssignmentGroup } from '#/packages/model/types/AdBreakdownModel';
import { AxisDecl, AxisDeclSettingsControlConfig } from '#/packages/model/types/Visualization';
import { AxisSettingsCheckbox } from '#/src/components/visualizations/Chart/settings/AxisSettingsCheckbox';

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

  const { scale } = modelValue[axis][type];

  return (
    <AxisSettingsCheckbox
      size={'sm'}
      tip={[
        "Change the chart's scale to logarithmic, which is useful for visualizing data with a wide range of values."
      ]}
      isSelected={scale === AxisScaleType.LOG}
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
