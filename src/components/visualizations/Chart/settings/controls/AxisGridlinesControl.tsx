import React from 'react';
import { AdBreakdownChartSettingsModel } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, AxisAssignmentGroup } from '#/packages/model/types/AdBreakdownModel';
import { AxisDecl, AxisDeclSettingsControlConfig } from '#/packages/model/types/Visualization';
import { AxisSettingsCheckbox } from '#/src/components/visualizations/Chart/settings/AxisSettingsCheckbox';

export const AxisGridlinesControl: React.FC<{
  axis: AxisAssignment;
  type: AxisAssignmentGroup;
  settingsModel: AdBreakdownChartSettingsModel;
}> = (props) => {
  const { axis, type, settingsModel } = props;
  const { modelValue, config, handleAxisSettingsChange } = settingsModel;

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
      tip={['Toggle the visibility of the grid lines on the chart.']}
      size={'sm'}
      isSelected={!guidelines}
      onChange={(val) =>
        handleAxisSettingsChange(axis, type, {
          guidelines: !val
        })
      }
    >
      Hide grid lines
    </AxisSettingsCheckbox>
  );
};
