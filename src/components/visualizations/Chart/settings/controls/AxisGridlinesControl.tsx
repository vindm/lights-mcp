import React from 'react';
import { Checkbox } from '#/packages/ui';
import { AxisSettingsCheckbox } from '#/src/components/visualizations/Chart/settings/AxisSettingsCheckbox';
import { AxisDecl, AxisDeclSettingsControlConfig } from '#/src/config/visualizationsConfig';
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

  const { guidelines } = modelValue[axis][type];

  return (
    <AxisSettingsCheckbox
      tip={[
        'Toggle the visibility of the grid lines on the chart.',
        'Hiding the grid lines can create a cleaner and less cluttered view.'
      ]}
      size={'sm'}
      isSelected={!guidelines}
      onChange={(val) =>
        settingsModel.handleAxisSettingsChange(axis, type, {
          guidelines: !val
        })
      }
    >
      Hide grid lines
    </AxisSettingsCheckbox>
  );
};
