import React from 'react';
import { AdBreakdownChartSettingsModel } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { AxisAssignment } from '#/packages/model/types/AdBreakdownModel';
import { AxisDecl, AxisDeclSettingsControlConfig } from '#/packages/model/types/Visualization';
import { AxisSettingsCheckbox } from '#/src/components/visualizations/Chart/settings/AxisSettingsCheckbox';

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
    <AxisSettingsCheckbox
      size={'sm'}
      tip={[
        'Adjust the chart to display each segment as a percentage of the total values for each group.'
      ]}
      isSelected={relative}
      onChange={(val) =>
        settingsModel.handleAxisSettingsChange(AxisAssignment.Y, 0, {
          relative: val
        })
      }
    >
      Show as percentages
    </AxisSettingsCheckbox>
  );
};
