import { AxisLeft, AxisRendererProps, AxisRight } from '@visx/axis';
import React, { useContext, useEffect, useRef } from 'react';
import { Dropdown, DropdownProps, FormField, classNames } from '#/packages/ui';
import { MetricLabelIcon } from '#/src/components/metrics/MetricsList';
import { YAxisSettings } from '#/src/components/visualizations/BarChart/AxisSettings';
import { BarChartContext } from '#/src/components/visualizations/BarChart/BarChartContext';
import { AxisHeader } from '#/src/components/visualizations/Chart/AxisHeader';
import {
  axisLineClassName,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';
import {
  AdBreakdownChartSettingsModel,
  YAxisType
} from '#/src/types/AdBreakdownChartSettingsModel';
import { ModelField } from '#/src/types/ModelField';

const yAxisComponentByType = {
  [YAxisType.LEFT]: AxisLeft,
  [YAxisType.RIGHT]: AxisRight
};

export const ChartYAxis: React.FC<
  Partial<Omit<AxisRendererProps<any>, 'label'>> & {
    type?: YAxisType;
    scale: AxisRendererProps<any>['scale'];
    axisKeys?: string[];
    modelFields?: ModelField[];
    colorScale?: (key: string, index?: number) => string;
    settingsModel?: AdBreakdownChartSettingsModel;
    height: number;
    width: number;
    top: number;
    left: number;
    showPlaceholder?: boolean;
    className?: string;
  }
> = (props) => {
  const {
    type = YAxisType.LEFT,
    axisKeys,
    modelFields,
    colorScale,
    settingsModel,
    top,
    left,
    width,
    height,
    showPlaceholder,
    className,
    ...rest
  } = props;

  const AxisComponent = yAxisComponentByType[type] || AxisLeft;

  const fields = axisKeys
    ?.map((key) => modelFields?.find((field) => key === field.propertyName))
    .filter(Boolean);

  const firstFieldLabel = fields?.[0]?.name;

  const label = !fields ? null : (
    <div className={'flex gap-x-1 min-h-4'}>
      {fields.map((field) => (
        <div
          key={field.propertyName}
          className={classNames(
            'flex gap-2 items-center',
            fields.length === 1 && type === YAxisType.RIGHT ? 'flex-row-reverse' : ''
          )}
        >
          {colorScale ? (
            <MetricLabelIcon
              propertyName={field.propertyName}
              colorScale={colorScale}
              className={'w-2 h-2'}
            />
          ) : null}
          {fields.length === 1 ? firstFieldLabel : null}
        </div>
      ))}
    </div>
  );

  return (
    <div className={classNames('relative z-40', className)}>
      <AxisHeader
        top={top}
        type={type}
        align={
          (fields?.length === 1 && firstFieldLabel?.length > 10) || fields?.length > 3
            ? 'side'
            : 'center'
        }
        label={
          settingsModel ? (
            <YAxisSettingsDropdown label={label} type={type} settingsModel={settingsModel} />
          ) : (
            label
          )
        }
      />
      <svg
        className={classNames('sticky shrink-0', {
          'right-0': type === YAxisType.RIGHT,
          'left-0': type === YAxisType.LEFT
        })}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
      >
        <AxisComponent
          top={top}
          left={left}
          axisLineClassName={axisLineClassName}
          tickLineProps={{ className: tickLineClassName }}
          tickLabelProps={{
            className: tickLabelClassName,
            visibility: showPlaceholder ? 'hidden' : undefined
          }}
          {...rest}
        />
      </svg>
    </div>
  );
};

const settingsFieldLabelByType = {
  [YAxisType.LEFT]: 'Left Y-Axis',
  [YAxisType.RIGHT]: 'Right Y-Axis'
};

const YAxisSettingsDropdown = React.memo(
  (
    props: {
      type: YAxisType;
      settingsModel: AdBreakdownChartSettingsModel;
    } & Omit<DropdownProps, 'type' | 'children'>
  ) => {
    const { type, settingsModel, ...rest } = props;

    const { setDisableToolTip } = useContext(BarChartContext);
    const disabledToolTip = useRef(false);

    useEffect(
      () => () => {
        if (disabledToolTip.current) {
          disabledToolTip.current = false;
          setDisableToolTip(false);
        }
      },
      []
    );

    return (
      <Dropdown
        size={'xs'}
        type={'menu'}
        color={'neutral'}
        weight={'ghost'}
        buttonProps={{ noBorder: true }}
        onOpenChange={(isOpen) => {
          setDisableToolTip(isOpen);
          disabledToolTip.current = isOpen;
        }}
        tip={{
          content: 'Axis settings',
          positionStrategy: 'fixed',
          place: type === YAxisType.LEFT ? 'right' : 'left'
        }}
        {...rest}
        label={
          <span
            className={classNames(
              'text-[10px] font-medium whitespace-nowrap',
              disabledToolTip.current ? '' : 'text-gray-500'
            )}
          >
            {rest.label}
          </span>
        }
      >
        <FormField
          label={
            <span className={'text-sm font-medium text-gray-600'}>
              {settingsFieldLabelByType[type]}
            </span>
          }
          className={'p-4 gap-y-4'}
        >
          <YAxisSettings settingsModel={settingsModel} type={type} />
        </FormField>
      </Dropdown>
    );
  }
);
