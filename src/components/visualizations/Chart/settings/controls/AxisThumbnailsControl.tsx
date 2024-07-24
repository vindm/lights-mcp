import React from 'react';
import { Checkbox } from '#/packages/ui';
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
    <Checkbox
      size={'sm'}
      color={'tertiary'}
      isDisabled={!settingDecl?.keys?.value && !keys.length}
      isSelected={!thumbnails}
      onChange={(val) =>
        settingsModel.handleAxisSettingsChange(axis, type, {
          thumbnails: !val
        })
      }
    >
      Hide thumbnails
    </Checkbox>
  );
};
