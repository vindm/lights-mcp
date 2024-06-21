import React from 'react';
import { FormField, classNames } from '#/packages/ui';
import { AxisGridlinesControl } from '#/src/components/visualizations/Chart/settings/controls/AxisGridlinesControl';
import { AxisKeysControl } from '#/src/components/visualizations/Chart/settings/controls/AxisKeysControl';
import { AxisScaleControl } from '#/src/components/visualizations/Chart/settings/controls/AxisScaleControl';
import { AxisThumbnailsControl } from '#/src/components/visualizations/Chart/settings/controls/AxisThumbnailsControl';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';

export const AxesSettings: React.FC<{
  settingsModel: AdBreakdownChartSettingsModel;
}> = (props) => {
  const { settingsModel } = props;

  return (
    <div className={'divide-y space-y-4'}>
      {[AxisAssignment.Y, AxisAssignment.X, AxisAssignment.SERIES].map((axis) => {
        const axisDecl = settingsModel.config.axes[axis];

        if (!axisDecl.settings) {
          return null;
        }

        return axisDecl.sides.slice(0, axisDecl.limit ?? Infinity).map((group) => {
          return (
            <AxisSettingsSection
              key={group}
              axis={axis}
              settingsModel={settingsModel}
              type={Number(group)}
            />
          );
        });
      })}
    </div>
  );
};

export const AxisSettingsSection: React.FC<{
  axis: AxisAssignment;
  type: AxisAssignmentGroup;
  settingsModel: AdBreakdownChartSettingsModel;
  className?: string;
}> = (props) => {
  const { axis, type, settingsModel, className } = props;

  if (!settingsModel.config.axes[axis]?.settings) {
    return null;
  }

  return (
    <FormField
      label={
        <span className={'text-xs font-semibold text-gray-500'}>
          {settingsModel.config.axes[axis].sideLabels?.[type]}
        </span>
      }
      className={classNames('pt-3 gap-y-3', className)}
    >
      <div className={'space-y-3 flex flex-col flex-1 items-start'}>
        <AxisKeysControl axis={axis} type={type} settingsModel={settingsModel} />
        <AxisScaleControl axis={axis} type={type} settingsModel={settingsModel} />
        <AxisThumbnailsControl axis={axis} type={type} settingsModel={settingsModel} />
        <AxisGridlinesControl axis={axis} type={type} settingsModel={settingsModel} />
      </div>
    </FormField>
  );
};
