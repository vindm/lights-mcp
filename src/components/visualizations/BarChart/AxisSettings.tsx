import React from 'react';
import { Checkbox, FormField, MenuKey, Select } from '#/packages/ui';
import {
  AdBreakdownChartSettingsModel,
  AxisScaleType,
  AxisType,
  XAxisType,
  YAxisType
} from '#/src/types/AdBreakdownChartSettingsModel';

export const AxesSettings: React.FC<{
  settingsModel: AdBreakdownChartSettingsModel;
}> = (props) => {
  const { settingsModel } = props;

  return (
    <>
      <div className={'divide-y space-y-4'}>
        <FormField
          label={<span className={'text-sm font-medium text-gray-600'}>X-Axis</span>}
          className={'pt-4 gap-y-4 font-bold'}
        >
          <XAxisSettings settingsModel={settingsModel} type={XAxisType.TOP} />
        </FormField>

        <FormField
          label={<span className={'text-sm font-medium text-gray-600'}>Left Y-Axis</span>}
          className={'pt-4 gap-y-4'}
        >
          <YAxisSettings settingsModel={settingsModel} type={YAxisType.LEFT} />
        </FormField>
        <FormField
          label={<span className={'text-sm font-medium text-gray-600'}>Right Y-Axis</span>}
          className={'pt-4 gap-y-4'}
        >
          <YAxisSettings settingsModel={settingsModel} type={YAxisType.RIGHT} />
        </FormField>
      </div>
    </>
  );
};

export const YAxisSettings: React.FC<{
  type: YAxisType;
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

  const { keys = [], scale, guidelines } = modelValue[AxisType.Y][type];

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
        <Select
          wFull
          useButtonWidth
          size={'sm'}
          value={scale}
          options={yAxisScaleOptions}
          disabled={!keys.length}
          onChange={(val) => handleYAxisScaleChange(type, val as AxisScaleType)}
        />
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
  type: XAxisType;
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

  const { keys = [], scale, guidelines, thumbnails } = modelValue[AxisType.X][type];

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
        <Select
          wFull
          useButtonWidth
          size={'sm'}
          value={scale}
          options={xAxisScaleOptions}
          disabled={!keys.length}
          onChange={(val) => handleXAxisScaleChange(type, val as AxisScaleType)}
        />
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
