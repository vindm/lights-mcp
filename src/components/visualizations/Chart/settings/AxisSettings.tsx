import React from 'react';
import { Checkbox, FormField, MenuKey, Select } from '#/packages/ui';
import {
  AdBreakdownChartSettingsModel,
  AxisScaleType
} from '#/src/types/AdBreakdownChartSettingsModel';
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
              className={'pt-4 gap-y-4'}
            >
              <YAxisSettings settingsModel={settingsModel} type={Number(group)} />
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
              <XAxisSettings settingsModel={settingsModel} type={Number(group)} />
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
              <SeriesAxisSettings settingsModel={settingsModel} type={Number(group)} />
            </FormField>
          );
        })}
    </div>
  );
};

export const YAxisSettings: React.FC<{
  type: AxisAssignmentGroup;
  settingsModel: AdBreakdownChartSettingsModel;
}> = (props) => {
  const { settingsModel, type } = props;

  const {
    modelValue,
    config,
    yAxisKeyOptions,
    handleYAxisKeysChange,
    handleYAxisScaleChange,
    handleYAxisGuidelinesChange
  } = settingsModel;

  const { keys = [], scale, guidelines } = modelValue[AxisAssignment.Y][type];

  const value = keys.slice(0, config.axes[AxisAssignment.Y].limit);

  const firstKeysOption = yAxisKeyOptions.find((option) => option.value === value[0]);
  const disabledAxisKeys = yAxisKeyOptions
    .filter((option) => firstKeysOption && option.renderFormat !== firstKeysOption.renderFormat)
    .map((option) => option.value);

  console.log('axis sett', {
    model: modelValue[AxisAssignment.Y][type],
    type,
    keys: value,
    yAxisKeyOptions
  });

  return (
    <div className={'space-y-3'}>
      {/*/!*<AxisKeysDroppable*!/*/}
      {/*//   key={[AxisAssignment.Y, type].join('_')}*/}
      {/*//   droppableId={[AxisAssignment.Y, type].join('_')}*/}
      {/*//   keys={keys}*/}
      {/*// />*/}
      <Select
        wFull
        multiple
        useButtonWidth
        size={'sm'}
        value={value as MenuKey[]}
        disabled={config.axes[AxisAssignment.Y].limit < 2}
        options={yAxisKeyOptions}
        placeholder={'No fields'}
        disabledKeys={disabledAxisKeys}
        onSelectionChange={(val) => {
          handleYAxisKeysChange(type, Array.from(val) as string[]);
        }}
      />
      <Checkbox
        size={'sm'}
        isDisabled={!keys.length}
        isSelected={scale === AxisScaleType.LOG}
        onChange={(val) =>
          handleYAxisScaleChange(type, val ? AxisScaleType.LOG : AxisScaleType.LINEAR)
        }
      >
        Logarithmic axis
      </Checkbox>
      <Checkbox
        size={'sm'}
        isDisabled={!keys.length}
        isSelected={Boolean(keys.length) && !guidelines}
        onChange={(val) => handleYAxisGuidelinesChange(type, !val)}
      >
        Hide grid lines
      </Checkbox>
    </div>
  );
};

export const XAxisSettings: React.FC<{
  type: AxisAssignmentGroup;
  settingsModel: AdBreakdownChartSettingsModel;
}> = (props) => {
  const { settingsModel, type } = props;

  const {
    config,
    modelValue,
    xAxisKeyOptions,
    xAxisScaleOptions,
    handleXAxisKeysChange,
    handleXAxisScaleChange,
    handleXAxisGuidelinesChange,
    handleXAxisThumbnailsChange
  } = settingsModel;

  const { keys = [], guidelines, thumbnails } = modelValue[AxisAssignment.X][type];

  const firstKeysOption = xAxisKeyOptions.find((option) => option.value === keys[0]);
  const disabledAxisKeys = xAxisKeyOptions
    .filter((option) => firstKeysOption && option.renderFormat !== firstKeysOption.renderFormat)
    .map((option) => option.value);

  console.log({
    xAxisKeyOptions,
    keys,
    modelValue
  });

  return (
    <div className={'space-y-3'}>
      <Select
        wFull
        multiple
        useButtonWidth
        size={'sm'}
        value={keys as MenuKey[]}
        disabled={config.axes[AxisAssignment.X].limit < 2}
        options={xAxisKeyOptions}
        placeholder={'No fields'}
        disabledKeys={disabledAxisKeys}
        onSelectionChange={(val) => handleXAxisKeysChange(type, val as string[])}
      />
      <Checkbox
        size={'sm'}
        isDisabled={!keys.length}
        isSelected={Boolean(keys.length) && !guidelines}
        onChange={(val) => handleXAxisGuidelinesChange(type, !val)}
      >
        Hide grid lines
      </Checkbox>
      <Checkbox
        size={'sm'}
        isDisabled={!keys.length}
        isSelected={Boolean(keys.length) && !thumbnails}
        onChange={(val) => handleXAxisThumbnailsChange(type, !val)}
      >
        Hide thumbnails
      </Checkbox>
    </div>
  );
};

export const SeriesAxisSettings: React.FC<{
  type: AxisAssignmentGroup;
  settingsModel: AdBreakdownChartSettingsModel;
}> = (props) => {
  const { settingsModel, type } = props;

  const {
    config,
    modelValue,
    xAxisKeyOptions,
    xAxisScaleOptions,
    handleXAxisKeysChange,
    handleXAxisScaleChange,
    handleXAxisGuidelinesChange,
    handleXAxisThumbnailsChange
  } = settingsModel;

  const { keys = [], scale, guidelines, thumbnails } = modelValue[AxisAssignment.SERIES][type];

  const firstKeysOption = xAxisKeyOptions.find((option) => option.value === keys[0]);
  const disabledAxisKeys = xAxisKeyOptions
    .filter((option) => firstKeysOption && option.renderFormat !== firstKeysOption.renderFormat)
    .map((option) => option.value);

  return (
    <div className={'space-y-3'}>
      <Select
        wFull
        multiple
        useButtonWidth
        size={'sm'}
        value={keys as MenuKey[]}
        disabled={config.axes[AxisAssignment.SERIES].limit < 2}
        options={xAxisKeyOptions}
        placeholder={'No fields'}
        disabledKeys={disabledAxisKeys}
        onSelectionChange={(val) => handleXAxisKeysChange(type, val as string[])}
      />
      <Checkbox
        size={'sm'}
        isDisabled={!keys.length}
        isSelected={Boolean(keys.length) && !guidelines}
        onChange={(val) => handleXAxisGuidelinesChange(type, !val)}
      >
        Hide grid lines
      </Checkbox>
      <Checkbox
        size={'sm'}
        isDisabled={!keys.length}
        isSelected={Boolean(keys.length) && !thumbnails}
        onChange={(val) => handleXAxisThumbnailsChange(type, !val)}
      >
        Hide thumbnails
      </Checkbox>
    </div>
  );
};
