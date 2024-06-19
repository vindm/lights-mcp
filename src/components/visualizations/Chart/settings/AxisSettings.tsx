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

  const settingsDecl = config.axes[AxisAssignment.Y]?.settings;

  if (!settingsDecl) {
    return null;
  }

  return (
    <div className={'space-y-3'}>
      {/*/!*<AxisKeysDroppable*!/*/}
      {/*//   key={[AxisAssignment.Y, type].join('_')}*/}
      {/*//   droppableId={[AxisAssignment.Y, type].join('_')}*/}
      {/*//   keys={keys}*/}
      {/*// />*/}
      {settingsDecl.keys ? (
        <Select
          wFull
          multiple
          useButtonWidth
          size={'sm'}
          disabled={config.axes[AxisAssignment.Y].limit < 2}
          value={settingsDecl.keys.value || (value as MenuKey[])}
          options={
            settingsDecl.keys?.value
              ? [{ id: settingsDecl.keys.value, label: settingsDecl.keys.value }]
              : yAxisKeyOptions
          }
          placeholder={'No fields'}
          disabledKeys={disabledAxisKeys}
          onSelectionChange={(val) => {
            handleYAxisKeysChange(type, Array.from(val) as string[]);
          }}
        />
      ) : null}
      {settingsDecl.scale ? (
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
      ) : null}
      {settingsDecl.gridlines ? (
        <Checkbox
          size={'sm'}
          isDisabled={!keys.length}
          isSelected={Boolean(keys.length) && !guidelines}
          onChange={(val) => handleYAxisGuidelinesChange(type, !val)}
        >
          Hide grid lines
        </Checkbox>
      ) : null}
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

  const settingsDecl = config.axes[AxisAssignment.X]?.settings;

  if (!settingsDecl) {
    return null;
  }

  return (
    <div className={'space-y-3'}>
      {settingsDecl.keys ? (
        <Select
          wFull
          multiple
          useButtonWidth
          size={'sm'}
          value={settingsDecl.keys.value || (keys as MenuKey[])}
          disabled
          options={
            settingsDecl.keys?.value
              ? [{ id: settingsDecl.keys.value, label: settingsDecl.keys.value }]
              : xAxisKeyOptions
          }
          placeholder={'No fields'}
          disabledKeys={disabledAxisKeys}
          onSelectionChange={(val) => handleXAxisKeysChange(type, val as string[])}
        />
      ) : null}
      {settingsDecl.gridlines ? (
        <Checkbox
          size={'sm'}
          isDisabled={!keys.length}
          isSelected={Boolean(keys.length) && !guidelines}
          onChange={(val) => handleXAxisGuidelinesChange(type, !val)}
        >
          Hide grid lines
        </Checkbox>
      ) : null}
      {settingsDecl.thumbnails ? (
        <Checkbox
          size={'sm'}
          isDisabled={!keys.length}
          isSelected={Boolean(keys.length) && !thumbnails}
          onChange={(val) => handleXAxisThumbnailsChange(type, !val)}
        >
          Hide thumbnails
        </Checkbox>
      ) : null}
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
    seriesAxisKeyOptions,
    handleSeriesAxisKeysChange,
    handleSeriesAxisThumbnailsChange
  } = settingsModel;

  const { keys = [], scale, guidelines, thumbnails } = modelValue[AxisAssignment.SERIES][type];

  const firstKeysOption = seriesAxisKeyOptions.find((option) => option.value === keys[0]);
  const disabledAxisKeys = seriesAxisKeyOptions
    .filter((option) => firstKeysOption && option.renderFormat !== firstKeysOption.renderFormat)
    .map((option) => option.value);

  const settingsDecl = config.axes[AxisAssignment.SERIES]?.settings;

  if (!settingsDecl) {
    return null;
  }

  return (
    <div className={'space-y-3'}>
      {settingsDecl.keys ? (
        <Select
          wFull
          multiple
          useButtonWidth
          size={'sm'}
          value={settingsDecl.keys.value || (keys as MenuKey[])}
          disabled
          options={
            settingsDecl.keys?.value
              ? [{ id: settingsDecl.keys.value, label: settingsDecl.keys.value }]
              : seriesAxisKeyOptions
          }
          placeholder={'No fields'}
          disabledKeys={disabledAxisKeys}
          onSelectionChange={(val) => handleSeriesAxisKeysChange(type, val as string[])}
        />
      ) : null}
      {settingsDecl.thumbnails ? (
        <Checkbox
          size={'sm'}
          isDisabled={!keys.length}
          isSelected={Boolean(keys.length) && !thumbnails}
          onChange={(val) => handleSeriesAxisThumbnailsChange(type, !val)}
        >
          Hide thumbnails
        </Checkbox>
      ) : null}
    </div>
  );
};
