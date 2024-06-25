import React from 'react';
import { Checkbox } from '#/packages/ui';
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
  axis: AxisAssignment;
  type: AxisAssignmentGroup;
  settingsModel: AdBreakdownChartSettingsModel;
}> = (props) => {
  const { axis, type, settingsModel } = props;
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

  console.log(modelValue[axis][type]);

  return (
    <Checkbox
      size={'sm'}
      color={'tertiary'}
      groupHover
      isSelected={scale === AxisScaleType.LOG}
      isDisabled={!settingDecl?.keys?.value && !keys.length}
      onChange={(val) => {
        settingsModel.handleAxisSettingsChange(axis, type, {
          scale: val ? AxisScaleType.LOG : AxisScaleType.LINEAR
        });
      }}
    >
      Logarithmic scale
    </Checkbox>
  );
};
