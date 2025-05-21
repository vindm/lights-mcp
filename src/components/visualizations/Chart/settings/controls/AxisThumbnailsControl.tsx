import React from 'react';
import { AdBreakdownChartSettingsModel } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, AxisAssignmentGroup } from '#/packages/model/types/AdBreakdownModel';
import { AxisDecl, AxisDeclSettingsControlConfig } from '#/packages/model/types/Visualization';
import { AxisSettingsCheckbox } from '#/src/components/visualizations/Chart/settings/AxisSettingsCheckbox';

export const AxisThumbnailsControl: React.FC<{
  axis?: AxisAssignment;
  type?: AxisAssignmentGroup;
  settingsModel: AdBreakdownChartSettingsModel;
}> = (props) => {
  const { settingsModel } = props;
  const { modelValue, config } = settingsModel;
  const { axis = config.breakdownAxis, type = 0 } = props;

  const vizConfig: AxisDecl = config.axes[axis] ?? {};
  const settingDecl = vizConfig?.settings;
  const controlDecl = (
    settingDecl?.thumbnails === true ? {} : settingDecl?.thumbnails
  ) as AxisDeclSettingsControlConfig;

  if (!controlDecl) {
    return null;
  }

  const { thumbnails } = modelValue[axis][type];

  return (
    <AxisSettingsCheckbox
      size={'sm'}
      tip={['Remove the thumbnails from the chart to simplify the view.']}
      isSelected={!thumbnails}
      onChange={(val) =>
        settingsModel.handleAxisSettingsChange(axis, type, {
          thumbnails: !val
        })
      }
    >
      Hide thumbnails
    </AxisSettingsCheckbox>
  );
};
