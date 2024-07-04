import { AxisLeft, AxisRendererProps, AxisRight, SharedAxisProps, TickFormatter } from '@visx/axis';
import { scaleLinear, scaleLog } from '@visx/scale';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useCallback, useContext, useEffect, useRef } from 'react';
import { Dropdown, DropdownProps, classNames, firstLetterUp } from '#/packages/ui';
import { MetricLabelIcon } from '#/src/components/metrics/MetricsList';
import { getFieldLabel } from '#/src/components/visualizations/BarChart/utils';
import { AxisHeader } from '#/src/components/visualizations/Chart/AxisHeader';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { AxisSettingsSection } from '#/src/components/visualizations/Chart/settings/AxisSettings';
import { hoveredCircleWidth } from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import {
  ColorScale,
  axisLineClassName,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';
import { FieldRenderFormat, ModelField } from '#/src/types/ModelField';
import { formatValueShort } from '#/src/utils/format/formatValueShort';

const axisComponentByAxisGroup: Record<AxisAssignmentGroup, React.FC<SharedAxisProps<any>>> = {
  [0]: AxisLeft,
  [1]: AxisRight
};

export const ChartYAxis: React.FC<
  Partial<Omit<AxisRendererProps<any>, 'label'>> & {
    type?: AxisAssignmentGroup;
    scale: AxisRendererProps<any>['scale'];
    axisKeys?: string[];
    modelFieldsMap?: ModelFieldsMap;
    focusedXAxisKey?: string;
    columnColorScale?: ColorScale;
    rowColorScale?: ColorScale;
    settingsModel?: AdBreakdownChartSettingsModel;
    height: number;
    width: number;
    top: number;
    left: number;
    percentage?: boolean;
    showPlaceholder?: boolean;
    className?: string;
  }
> = (props) => {
  const {
    type = 0,
    scale,
    axisKeys,
    modelFieldsMap,
    columnColorScale,
    rowColorScale,
    settingsModel,
    top,
    left,
    width,
    height,
    focusedXAxisKey,
    showPlaceholder,
    percentage,
    className,
    ...rest
  } = props;

  const AxisComponent = axisComponentByAxisGroup[type] || AxisLeft;

  const { adsAccount, setDisableToolTip } = useContext(ChartContext);

  const fields = axisKeys?.map((key) => modelFieldsMap?.get(key)).filter(Boolean) as ModelField[];
  const firstFieldKey = fields?.[0]?.propertyName;
  const firstFieldLabel = fields?.[0]?.name;

  const logAxisScale = scaleLog({
    nice: true,
    round: true,
    clamp: true,
    domain: [0.1, 100],
    range: scale.range()
  });

  const axisScale = scaleLinear({
    domain: [0, 100],
    range: scale.range()
  });

  const finalScale = percentage
    ? settingsModel?.modelValue[AxisAssignment.Y][type].scale === 'log'
      ? logAxisScale
      : axisScale
    : scale;

  const tickFormat = useCallback(
    (v) =>
      showPlaceholder || !firstFieldKey
        ? ''
        : percentage
          ? formatValueShort(v / 100, FieldRenderFormat.PERCENTAGE, adsAccount?.currency)
          : getFieldLabel(firstFieldKey, v, modelFieldsMap, adsAccount?.currency),
    [firstFieldKey, modelFieldsMap, adsAccount?.currency, showPlaceholder, percentage]
  ) as TickFormatter<unknown>;

  console.log();

  const label = !fields ? null : (
    // <span className={'min-h-4 truncate'}>{fields.map((field) => field.name).join(', ')}</span>

    <div className={'flex items-center'}>
      <AnimatePresence>
        {fields.map((field, i) => (
          <div
            key={field.propertyName}
            className={classNames(
              'flex items-center transition-all delay-300 duration-300',
              type === 1 ? 'flex-row-reverse' : '',
              focusedXAxisKey && field.propertyName !== focusedXAxisKey
                ? 'opacity-30'
                : 'opacity-100'
            )}
          >
            {columnColorScale ? (
              <MetricLabelIcon
                propertyName={field.propertyName}
                colorScale={columnColorScale}
                className={classNames('w-2 h-2 border border-white', i === 0 ? '' : '-ml-1')}
              />
            ) : null}

            <motion.div
              layout
              initial={{ width: 0, margin: 0, opacity: 0 }}
              animate={{
                width: field.propertyName === focusedXAxisKey ? 'fit-content' : 0,
                marginLeft: field.propertyName === focusedXAxisKey && type === 0 ? '8px' : 0,
                marginRight: field.propertyName === focusedXAxisKey && type === 1 ? '8px' : 0,
                opacity: field.propertyName === focusedXAxisKey ? 100 : 0
              }}
              exit={{ width: 0, margin: 0, opacity: 0 }}
              transition={{
                delay: 0.3,
                duration: 0.3
              }}
              className={classNames(
                `truncate group-hover/header:w-fit group-hover/header:${type === 0 ? 'ml-2' : 'mr-2'} group-hover/header:opacity-100`
              )}
            >
              <span className={'text-black'}>{field.name}</span>
            </motion.div>
          </div>
        ))}
      </AnimatePresence>
    </div>
  );

  return (
    <div className={classNames('relative z-30', className)}>
      <AxisHeader
        top={top}
        type={type}
        align={'side'}
        label={
          settingsModel ? (
            <YAxisSettingsDropdown
              buttonProps={{ className: 'group/header' }}
              label={label}
              type={type}
              columnColorScale={columnColorScale}
              rowColorScale={rowColorScale}
              settingsModel={settingsModel}
              setDisableToolTip={setDisableToolTip}
            />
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
              focusedXAxisKey && !axisKeys?.includes(focusedXAxisKey) ? `opacity-30` : ''
            ),
            visibility: showPlaceholder ? 'hidden' : undefined
          }}
          scale={finalScale}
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
      columnColorScale?: ColorScale;
      rowColorScale?: ColorScale;
      settingsModel: AdBreakdownChartSettingsModel;
      setDisableToolTip: (isDisabled: boolean) => void;
    } & Omit<DropdownProps, 'type' | 'children'>
  ) => {
    const { type, settingsModel, setDisableToolTip, columnColorScale, rowColorScale, ...rest } =
      props;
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
        color={'secondary'}
        weight={'ghost'}
        onOpenChange={(isOpen) => {
          setDisableToolTip(isOpen);
          disabledToolTip.current = isOpen;
        }}
        width={'250px'}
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
        <AxisSettingsSection
          axis={AxisAssignment.Y}
          settingsModel={settingsModel}
          columnColorScale={columnColorScale}
          rowColorScale={rowColorScale}
          type={type}
          className={'p-4'}
        />
      </Dropdown>
    );
  }
);
