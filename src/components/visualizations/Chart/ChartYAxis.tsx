import { AxisLeft, AxisRendererProps, AxisRight, SharedAxisProps, TickFormatter } from '@visx/axis';
import React, { useCallback, useContext, useEffect, useRef } from 'react';
import { Dropdown, DropdownProps, FormField, classNames, firstLetterUp } from '#/packages/ui';
import { MetricLabelIcon } from '#/src/components/metrics/MetricsList';
import { BarChartContext } from '#/src/components/visualizations/BarChart/BarChartContext';
import { getFieldLabel } from '#/src/components/visualizations/BarChart/utils';
import { AxisHeader } from '#/src/components/visualizations/Chart/AxisHeader';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { AxisSettingsSection } from '#/src/components/visualizations/Chart/settings/AxisSettings';
import {
  axisLineClassName,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';
import { ModelField } from '#/src/types/ModelField';

const axisComponentByAxisGroup: Record<AxisAssignmentGroup, React.FC<SharedAxisProps<any>>> = {
  [0]: AxisLeft,
  [1]: AxisRight
};

const settingsFieldLabelByAxisGroup: Record<AxisAssignmentGroup, string> = {
  [0]: 'Left Axis',
  [1]: 'Right Axis'
};

export const ChartYAxis: React.FC<
  Partial<Omit<AxisRendererProps<any>, 'label'>> & {
    type?: AxisAssignmentGroup;
    scale: AxisRendererProps<any>['scale'];
    axisKeys?: string[];
    modelFieldsMap?: ModelFieldsMap;
    focusedXAxisKey?: string;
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
    type = 0,
    axisKeys,
    modelFieldsMap,
    colorScale,
    settingsModel,
    top,
    left,
    width,
    height,
    focusedXAxisKey,
    showPlaceholder,
    className,
    ...rest
  } = props;

  const AxisComponent = axisComponentByAxisGroup[type] || AxisLeft;

  const { adsAccount } = useContext(ChartContext);

  const fields = axisKeys?.map((key) => modelFieldsMap?.get(key)).filter(Boolean) as ModelField[];
  const firstFieldKey = fields?.[0]?.propertyName;
  const firstFieldLabel = fields?.[0]?.name;

  const tickFormat = useCallback(
    (v) =>
      showPlaceholder || !firstFieldKey
        ? ''
        : getFieldLabel(firstFieldKey, v, modelFieldsMap, adsAccount?.currency),
    [firstFieldKey, modelFieldsMap, adsAccount?.currency]
  ) as TickFormatter<unknown>;

  const label = !fields ? null : (
    <div className={'flex gap-x-1 min-h-4'}>
      {fields.map((field) => (
        <div
          key={field.propertyName}
          className={classNames(
            'flex gap-2 items-center',
            fields.length === 1 && type === 1 ? 'flex-row-reverse' : ''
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
    <div className={classNames('relative z-30', className)}>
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
          'right-0': type === 1,
          'left-0': type === 0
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
            className: classNames(
              'transition-opacity delay-100 duration-300',
              tickLabelClassName,
              focusedXAxisKey && !axisKeys?.includes(focusedXAxisKey) ? `opacity-20` : ''
            ),
            visibility: showPlaceholder ? 'hidden' : undefined
          }}
          tickFormat={tickFormat}
          {...rest}
        />
      </svg>
    </div>
  );
};

export const YAxisSettingsDropdown = React.memo(
  (
    props: {
      type: AxisAssignmentGroup;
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
        placement={type === 1 ? 'left top' : 'right top'}
        tip={{
          content: 'Axis settings',
          positionStrategy: 'fixed',
          place: type === 0 ? 'right' : 'left'
        }}
        {...rest}
        label={
          <span
            className={classNames(
              'text-[10px] font-medium whitespace-nowrap',
              disabledToolTip.current ? '' : 'text-gray-500'
            )}
          >
            {typeof rest.label === 'string'
              ? rest.label?.split(' ').map(firstLetterUp).join(' ')
              : rest.label}
          </span>
        }
      >
        <FormField
          label={
            <span className={'text-sm font-medium text-gray-600'}>
              {settingsFieldLabelByAxisGroup[type]}
            </span>
          }
          className={'p-4 gap-y-4'}
        >
          <AxisSettingsSection axis={AxisAssignment.Y} settingsModel={settingsModel} type={type} />
        </FormField>
      </Dropdown>
    );
  }
);
