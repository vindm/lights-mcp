import React from 'react';
import { FormField } from '#/packages/ui';
import { AxisGridlinesControl } from '#/src/components/visualizations/Chart/settings/AxisGridlinesControl';
import { AxisKeysControl } from '#/src/components/visualizations/Chart/settings/AxisKeysControl';
import { AxisScaleControl } from '#/src/components/visualizations/Chart/settings/AxisScaleControl';
import { AxisThumbnailsControl } from '#/src/components/visualizations/Chart/settings/AxisThumbnailsControl';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';

export const AxesSettings: React.FC<{
  settingsModel: AdBreakdownChartSettingsModel;
}> = (props) => {
  const { settingsModel } = props;

  return (
    <div className={'divide-y space-y-4'}>
      {Object.keys(settingsModel.modelValue[AxisAssignment.Y])
        .slice(0, Math.min(settingsModel.config.axes[AxisAssignment.Y].limit, 2))
        .map((group) => {
          return (
            <FormField
              key={group}
              label={
                <span className={'text-sm font-medium text-gray-600'}>
                  {Number(group) === 0 ? 'Left Axis' : 'Right Axis'}
                </span>
              }
              className={'pt-3 gap-y-2'}
            >
              <AxisSettingsSection
                axis={AxisAssignment.Y}
                settingsModel={settingsModel}
                type={Number(group)}
              />
            </FormField>
          );
        })}
      {Object.keys(settingsModel.modelValue[AxisAssignment.X])
        .slice(0, Math.min(settingsModel.config.axes[AxisAssignment.X].limit, 1))
        .map((group) => {
          return (
            <FormField
              key={group}
              label={
                <span className={'text-sm font-medium text-gray-600'}>
                  {Number(group) === 0 ? 'Bottom Axis' : 'Top Axis'}
                </span>
              }
              className={'pt-4 gap-y-4'}
            >
              <AxisSettingsSection
                axis={AxisAssignment.X}
                settingsModel={settingsModel}
                type={Number(group)}
              />
            </FormField>
          );
        })}
      {Object.keys(settingsModel.modelValue[AxisAssignment.SERIES])
        .slice(0, Math.min(settingsModel.config.axes[AxisAssignment.SERIES].limit, 1))
        .map((group) => {
          return (
            <FormField
              key={group}
              label={
                <span className={'text-sm font-medium text-gray-600'}>
                  {Number(group) === 0 ? 'Bottom Axis' : 'Top Axis'}
                </span>
              }
              className={'pt-4 gap-y-4'}
            >
              <AxisSettingsSection
                axis={AxisAssignment.SERIES}
                settingsModel={settingsModel}
                type={Number(group)}
              />
            </FormField>
          );
        })}
    </div>
  );
};

export const AxisSettingsSection: React.FC<{
  axis: AxisAssignment;
  type: AxisAssignmentGroup;
  settingsModel: AdBreakdownChartSettingsModel;
}> = (props) => {
  const { axis, type, settingsModel } = props;

  if (!settingsModel.config.axes[axis]?.settings) {
    return null;
  }

  return (
    <div className={'space-y-3 flex flex-col flex-1 items-start'}>
      <AxisKeysControl axis={axis} type={type} settingsModel={settingsModel} />
      <AxisScaleControl axis={axis} type={type} settingsModel={settingsModel} />
      <AxisThumbnailsControl axis={axis} type={type} settingsModel={settingsModel} />
      <AxisGridlinesControl axis={axis} type={type} settingsModel={settingsModel} />
    </div>
  );
};
