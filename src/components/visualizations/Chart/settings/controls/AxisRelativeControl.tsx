import React from 'react';
import { Checkbox } from '#/packages/ui';
import {
  AxisDecl,
  AxisDeclSettingsControlConfig
} from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';

export const AxisRelativeControl: React.FC<{
  settingsModel: AdBreakdownChartSettingsModel;
}> = (props) => {
  const { settingsModel } = props;
  const { modelValue, config } = settingsModel;

  const vizConfig: AxisDecl = config.axes[AxisAssignment.Y] ?? {};
  const settingDecl = vizConfig?.settings;
  const controlDecl = (
    settingDecl?.relative === true ? {} : settingDecl?.relative
  ) as AxisDeclSettingsControlConfig;

  if (!controlDecl) {
    return null;
  }

  const { relative } = modelValue[AxisAssignment.Y][0];

  return (
    <Checkbox
      size={'sm'}
      color={'tertiary'}
      isSelected={relative}
      onChange={(val) =>
        settingsModel.handleAxisSettingsChange(AxisAssignment.Y, 0, {
          relative: val
        })
      }
    >
      100% column view
    </Checkbox>
  );
};
