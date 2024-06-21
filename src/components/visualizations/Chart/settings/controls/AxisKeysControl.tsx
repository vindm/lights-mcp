import React from 'react';
import { MenuKey, Select } from '#/packages/ui';
import {
  AxisDecl,
  AxisDeclSettingsControlConfig
} from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';

export const AxisKeysControl: React.FC<{
  axis: AxisAssignment;
  type: AxisAssignmentGroup;
  settingsModel: AdBreakdownChartSettingsModel;
}> = (props) => {
  const { axis, type, settingsModel } = props;
  const { modelValue, config, axesSettings } = settingsModel;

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

  const value = keys.slice(0, vizConfig.limit);

  const firstKeysOption = options.find((option) => option.value === value[0]);
  const disabledAxisKeys = options
    .filter((option) => firstKeysOption && option.renderFormat !== firstKeysOption.renderFormat)
    .map((option) => option.value);

  const finalOptions = settingKeys?.value
    ? [{ value: settingKeys.value, label: settingKeys.value }]
    : options;

  return (
    <Select
      wFull
      multiple
      label={(selectedItems, { open }) =>
        selectedItems?.length ? (
          <div className={'flex flex-wrap items-center [& *]:overflow-visible gap-1'}>
            {selectedItems.map((item, i) => (
              <span key={item.id} className={'inline-flex'}>
                {item.label}
                {i === selectedItems.length - 1 ? null : ','}
              </span>
            ))}
          </div>
        ) : (
          <span className={open ? 'inherit' : 'text-gray-500'}>{'No fields'}</span>
        )
      }
      useButtonWidth
      size={'sm'}
      disabled={(vizConfig?.limit || Infinity) < 2 || finalOptions.length < 2}
      value={settingKeys.value || (value as MenuKey[])}
      options={finalOptions}
      disabledKeys={disabledAxisKeys}
      onSelectionChange={(val) => {
        settingsModel.handleAxisSettingsChange(axis, type, { keys: Array.from(val) as string[] });
      }}
    />
  );
};
