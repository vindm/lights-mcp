import React from 'react';
import { AxisSettingsCheckbox } from '#/src/components/visualizations/Chart/settings/AxisSettingsCheckbox';
import {
  AxisDecl,
  AxisDeclSettingsControlConfig
} from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';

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
        'Adjust the chart to display each segment as a percentage of the total values for each group.',
        'This allows for easy comparison of the relative contributions of different metrics within each group, making it easier to see the distribution of metrics as percentages.'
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
