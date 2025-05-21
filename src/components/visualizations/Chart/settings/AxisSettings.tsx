import React, { memo } from 'react';
import { AdBreakdownChartSettingsModel } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, AxisAssignmentGroup } from '#/packages/model/types/AdBreakdownModel';
import { labelByAxis } from '#/packages/model/visualizationsConfig';
import { FormField, classNames } from '#/packages/ui';
import { AxisGridlinesControl } from '#/src/components/visualizations/Chart/settings/controls/AxisGridlinesControl';
import { AxisKeysControl } from '#/src/components/visualizations/Chart/settings/controls/AxisKeysControl';
import { AxisRelativeControl } from '#/src/components/visualizations/Chart/settings/controls/AxisRelativeControl';
import { AxisScaleControl } from '#/src/components/visualizations/Chart/settings/controls/AxisScaleControl';
import { AxisThumbnailsControl } from '#/src/components/visualizations/Chart/settings/controls/AxisThumbnailsControl';
import { ColorScale } from '#/src/components/visualizations/utils';

export const AxesSettings: React.FC<{
  settingsModel: AdBreakdownChartSettingsModel;
  columnColorScale?: ColorScale;
  rowColorScale?: ColorScale;
}> = (props) => {
  const { settingsModel, columnColorScale, rowColorScale } = props;

  return (
    <div className={'divide-y space-y-4'}>
      <AxisSettingsFormField label={'General'}>
        <div className={'flex flex-col gap-y-2'}>
          <AxisScaleControl settingsModel={settingsModel} />
          <AxisRelativeControl settingsModel={settingsModel} />
          <AxisThumbnailsControl settingsModel={settingsModel} />
        </div>
      </AxisSettingsFormField>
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

const AxisSettingsFormField = memo((props) => {
  const { label, className, ...rest } = props;

  return (
    <FormField
      label={<span className={'text-xs font-medium text-gray-500 tracking-wide'}>{label}</span>}
      className={classNames('pt-2.5 gap-y-3', className)}
      {...rest}
    />
  );
});

export const AxisSettingsSection: React.FC<{
  axis: AxisAssignment;
  type: AxisAssignmentGroup;
  columnColorScale?: ColorScale;
  rowColorScale?: ColorScale;
  settingsModel: AdBreakdownChartSettingsModel;
  className?: string;
}> = memo((props) => {
  const { axis, type, settingsModel, className, columnColorScale, rowColorScale } = props;

  if (!settingsModel.config.axes[axis]?.settings) {
    return null;
  }
  return (
    <AxisSettingsFormField
      label={[labelByAxis[axis], settingsModel.config.axes[axis].sideLabels?.[type]]
        .filter(Boolean)
        .join(' ')}
      className={className}
    >
      <div className={'gap-y-2 flex flex-col flex-1'}>
        <AxisKeysControl
          axis={axis}
          type={type}
          settingsModel={settingsModel}
          columnColorScale={columnColorScale}
          rowColorScale={rowColorScale}
        />
        <AxisGridlinesControl axis={axis} type={type} settingsModel={settingsModel} />
      </div>
    </AxisSettingsFormField>
  );
});
