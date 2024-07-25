import React from 'react';
import { Checkbox } from '#/packages/ui';
import { AxisSettingsCheckbox } from '#/src/components/visualizations/Chart/settings/AxisSettingsCheckbox';
import {
  AxisDecl,
  AxisDeclSettingsControlConfig
} from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';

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

  const { keys = [], thumbnails } = modelValue[axis][type];

  return (
    <AxisSettingsCheckbox
      size={'sm'}
      tip={[
        'Remove the thumbnails from the chart to simplify the view.',
        'This can help reduce visual clutter and make the data easier to analyze.'
      ]}
      isDisabled={!settingDecl?.keys?.value && !keys.length}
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
