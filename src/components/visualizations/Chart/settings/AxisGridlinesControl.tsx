import React from 'react';
import { Checkbox } from '#/packages/ui';
import {
  AxisDecl,
  AxisDeclSettingsControlConfig
} from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';

export const AxisGridlinesControl: React.FC<{
  axis: AxisAssignment;
  type: AxisAssignmentGroup;
  settingsModel: AdBreakdownChartSettingsModel;
}> = (props) => {
  const { axis, type, settingsModel } = props;
  const { modelValue, config } = settingsModel;

  const vizConfig: AxisDecl = config.axes[axis] ?? {};
  const settingDecl = vizConfig?.settings;
  const controlDecl = (
    settingDecl?.gridlines === true ? {} : settingDecl?.gridlines
  ) as AxisDeclSettingsControlConfig;

  if (!controlDecl) {
    return null;
  }

  const { keys = [], guidelines } = modelValue[axis][type];

  return (
    <Checkbox
      size={'sm'}
      color={'tertiary'}
      isDisabled={!settingDecl?.keys?.value && !keys.length}
      isSelected={!guidelines}
      onChange={(val) =>
        settingsModel.handleAxisSettingsChange(axis, type, {
          guidelines: !val
        })
      }
    >
      Hide grid lines
    </Checkbox>
  );
};
