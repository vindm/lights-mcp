import React from 'react';
import { FormField, classNames } from '#/packages/ui';
import { AxisGridlinesControl } from '#/src/components/visualizations/Chart/settings/controls/AxisGridlinesControl';
import { AxisKeysControl } from '#/src/components/visualizations/Chart/settings/controls/AxisKeysControl';
import { AxisRelativeControl } from '#/src/components/visualizations/Chart/settings/controls/AxisRelativeControl';
import { AxisScaleControl } from '#/src/components/visualizations/Chart/settings/controls/AxisScaleControl';
import { AxisThumbnailsControl } from '#/src/components/visualizations/Chart/settings/controls/AxisThumbnailsControl';
import { ColorScale } from '#/src/components/visualizations/utils';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';

export const AxesSettings: React.FC<{
  settingsModel: AdBreakdownChartSettingsModel;
  columnColorScale?: ColorScale;
  rowColorScale?: ColorScale;
}> = (props) => {
  const { settingsModel, columnColorScale, rowColorScale } = props;

  return (
    <div className={'divide-y space-y-4'}>
      <div className={'flex flex-col gap-y-3 mt-4 items-start'}>
        <AxisRelativeControl settingsModel={settingsModel} />
        {/*<AxisThumbnailsControl settingsModel={settingsModel} />*/}
      </div>
      {[AxisAssignment.Y, AxisAssignment.X].map((axis) => {
        const axisDecl = settingsModel.config.axes[axis];

        if (!axisDecl.settings) {
          return null;
        }

        return axisDecl.sides.slice(0, axisDecl.max ?? Infinity).map((group) => {
          return (
            <AxisSettingsSection
              key={group}
              axis={axis}
              settingsModel={settingsModel}
              type={Number(group)}
              rowColorScale={rowColorScale}
              columnColorScale={columnColorScale}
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
  columnColorScale?: ColorScale;
  rowColorScale?: ColorScale;
  settingsModel: AdBreakdownChartSettingsModel;
  className?: string;
}> = (props) => {
  const { axis, type, settingsModel, className, columnColorScale, rowColorScale } = props;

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
        <AxisKeysControl
          axis={axis}
          type={type}
          settingsModel={settingsModel}
          columnColorScale={columnColorScale}
          rowColorScale={rowColorScale}
        />
        <AxisScaleControl axis={axis} type={type} settingsModel={settingsModel} />
        <AxisThumbnailsControl axis={axis} type={type} settingsModel={settingsModel} />
        <AxisGridlinesControl axis={axis} type={type} settingsModel={settingsModel} />
      </div>
    </FormField>
  );
};
