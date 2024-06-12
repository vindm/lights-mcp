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
    <>
      <div className={'divide-y space-y-4'}>
        <FormField
          label={<span className={'text-sm font-medium text-gray-600'}>Left Axis</span>}
          className={'pt-4 gap-y-4'}
        >
          <YAxisSettings settingsModel={settingsModel} type={0} />
        </FormField>
        <FormField
          label={<span className={'text-sm font-medium text-gray-600'}>Right Axis</span>}
          className={'pt-4 gap-y-4'}
        >
          <YAxisSettings settingsModel={settingsModel} type={1} />
        </FormField>
        <FormField
          label={<span className={'text-sm font-medium text-gray-600'}>Bottom Axis</span>}
          className={'pt-4 gap-y-4 font-bold'}
        >
          <XAxisSettings settingsModel={settingsModel} type={0} />
        </FormField>
      </div>
    </>
  );
};

export const YAxisSettings: React.FC<{
  type: AxisAssignmentGroup;
  settingsModel: AdBreakdownChartSettingsModel;
}> = (props) => {
  const { settingsModel, type } = props;

  const {
    modelValue,
    yAxisKeyOptions,
    yAxisScaleOptions,
    handleYAxisKeysChange,
    handleYAxisScaleChange,
    handleYAxisGuidelinesChange
  } = settingsModel;

  const { keys = [], scale, guidelines } = modelValue[AxisAssignment.Y][type];

  const firstKeysOption = yAxisKeyOptions.find((option) => option.value === keys[0]);
  const disabledAxisKeys = yAxisKeyOptions
    .filter((option) => firstKeysOption && option.renderFormat !== firstKeysOption.renderFormat)
    .map((option) => option.value);

  return (
    <div className={'space-y-3'}>
      <div className={'space-y-2'}>
        <Select
          wFull
          multiple
          useButtonWidth
          size={'sm'}
          value={keys as MenuKey[]}
          options={yAxisKeyOptions}
          placeholder={'No fields'}
          disabledKeys={disabledAxisKeys}
          onSelectionChange={(val) => handleYAxisKeysChange(type, val as string[])}
        />
        {/*<Select*/}
        {/*  wFull*/}
        {/*  useButtonWidth*/}
        {/*  size={'sm'}*/}
        {/*  value={scale}*/}
        {/*  options={yAxisScaleOptions}*/}
        {/*  disabled={!keys.length}*/}
        {/*  onChange={(val) => handleYAxisScaleChange(type, val as AxisScaleType)}*/}
        {/*/>*/}
      </div>
      <Checkbox
        size={'sm'}
        isDisabled={!keys.length}
        isSelected={Boolean(keys.length) && guidelines}
        onChange={(val) => handleYAxisGuidelinesChange(type, val)}
      >
        Gridlines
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
    modelValue,
    xAxisKeyOptions,
    xAxisScaleOptions,
    handleXAxisKeysChange,
    handleXAxisScaleChange,
    handleXAxisGuidelinesChange,
    handleXAxisThumbnailsChange
  } = settingsModel;

  const { keys = [], scale, guidelines, thumbnails } = modelValue[AxisAssignment.X][type];

  console.log({
    keys,
    xAxisKeyOptions,
    m: modelValue
  });

  const firstKeysOption = xAxisKeyOptions.find((option) => option.value === keys[0]);
  const disabledAxisKeys = xAxisKeyOptions
    .filter((option) => firstKeysOption && option.renderFormat !== firstKeysOption.renderFormat)
    .map((option) => option.value);

  return (
    <div className={'space-y-3'}>
      <div className={'space-y-2'}>
        <Select
          wFull
          multiple
          useButtonWidth
          size={'sm'}
          value={keys as MenuKey[]}
          options={xAxisKeyOptions}
          placeholder={'No fields'}
          disabledKeys={disabledAxisKeys}
          onSelectionChange={(val) => handleXAxisKeysChange(type, val as string[])}
        />
        {/*<Select*/}
        {/*  wFull*/}
        {/*  useButtonWidth*/}
        {/*  size={'sm'}*/}
        {/*  value={scale}*/}
        {/*  options={xAxisScaleOptions}*/}
        {/*  disabled={!keys.length}*/}
        {/*  onChange={(val) => handleXAxisScaleChange(type, val as AxisScaleType)}*/}
        {/*/>*/}
      </div>
      <Checkbox
        size={'sm'}
        isDisabled={!keys.length}
        isSelected={Boolean(keys.length) && guidelines}
        onChange={(val) => handleXAxisGuidelinesChange(type, val)}
      >
        Gridlines
      </Checkbox>
      <Checkbox
        size={'sm'}
        isDisabled={!keys.length}
        isSelected={Boolean(keys.length) && thumbnails}
        onChange={(val) => handleXAxisThumbnailsChange(type, val)}
      >
        Thumbnails
      </Checkbox>
    </div>
  );
};
