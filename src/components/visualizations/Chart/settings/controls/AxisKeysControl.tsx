import React from 'react';
import { AdBreakdownChartSettingsModel } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, AxisAssignmentGroup } from '#/packages/model/types/AdBreakdownModel';
import { AxisDecl, AxisDeclSettingsControlConfig } from '#/packages/model/types/Visualization';
import { MenuKey, Select } from '#/packages/ui';
import { MetricLabelIcon } from '#/src/components/metrics/MetricLabelIcon';
import { ColorScale } from '#/src/components/visualizations/utils';

const defaultColorScale = () => 'gray-200';

export const AxisKeysControl: React.FC<{
  axis: AxisAssignment;
  type: AxisAssignmentGroup;
  columnColorScale?: ColorScale;
  rowColorScale?: ColorScale;
  settingsModel: AdBreakdownChartSettingsModel;
}> = (props) => {
  const { axis, type, settingsModel, columnColorScale } = props;
  const { modelValue, config, axesSettings, handleAxisSettingsChange } = settingsModel;

  const vizConfig: AxisDecl = config.axes[axis] ?? {};
  const settingDecl = vizConfig?.settings;
  const settingKeys = (
    settingDecl?.keys === true ? {} : settingDecl?.keys
  ) as AxisDeclSettingsControlConfig;

  if (!settingKeys) {
    return null;
  }

  const { keys = [] } = modelValue[axis][type];
  const options = axesSettings[axis].keyOptions || [];

  const value = keys.slice(0, vizConfig.max);

  const firstKeysOption = options.find((option) => option.value === value[0]);
  const disabledAxisKeys = options
    .filter((option) => firstKeysOption && option.renderFormat !== firstKeysOption.renderFormat)
    .map((option) => option.value);

  const settingsValue = (
    (settingKeys?.value &&
      (Array.isArray(settingKeys?.value) ? settingKeys?.value : [settingKeys.value])) ||
    []
  )
    .map((opt) => (typeof opt === 'string' ? { value: opt, label: opt } : opt))
    .filter(Boolean);

  const finalValue = settingsValue.length ? settingsValue : options;

  const finalOptions = finalValue.map((item) => ({
    ...item,
    icon: (
      <MetricLabelIcon
        size={'xs'}
        propertyName={item.value}
        withBorder
        colorScale={
          (axis === AxisAssignment.Y ? columnColorScale : defaultColorScale) || defaultColorScale
        }
      />
    )
  }));

  return (
    <Select
      wFull
      multiple
      color={'neutral'}
      tip={{
        place: 'left',
        positionStrategy: 'fixed',
        offset: 16,
        content: [
          'Select metrics to display on the Y axis.',
          'Only metrics of the same data type can be selected together, as different types (e.g., numbers, monetary values, float values) require different scales and cannot be mixed.'
        ]
      }}
      label={(selectedItems, { open }) =>
        selectedItems?.length ? (
          <div className={'flex flex-wrap items-center [&_*]:overflow-visible gap-x-1.5 gap-y-0.5'}>
            {selectedItems.map((item, i) => (
              <span
                key={item.id}
                className={'inline-flex items-center truncate [&_*]:truncate font-medium'}
              >
                <span className={'no-wrap inline-flex items-center gap-x-[7px]'}>
                  {item.icon} {item.label}
                </span>
                {i === selectedItems.length - 1 ? null : ','}
              </span>
            ))}
          </div>
        ) : (
          <span className={open ? 'inherit' : 'text-gray-500'}>{'No metrics'}</span>
        )
      }
      buttonClassName={'pl-[7px]'}
      useButtonWidth
      size={'sm'}
      value={settingKeys.value || (value as MenuKey[])}
      options={finalOptions}
      disabledKeys={disabledAxisKeys}
      onSelectionChange={(val) => {
        handleAxisSettingsChange(axis, type, { keys: Array.from(val) as string[] });
      }}
    />
  );
};
