import { AxisLeft, AxisRendererProps, AxisRight, SharedAxisProps, TickFormatter } from '@visx/axis';
import { scaleLinear, scaleLog } from '@visx/scale';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useCallback, useContext, useEffect, useMemo, useRef } from 'react';
import { Dropdown, DropdownProps, classNames, firstLetterUp } from '#/packages/ui';
import { MetricLabelIcon } from '#/src/components/metrics/MetricsList';
import { getFieldLabel } from '#/src/components/visualizations/BarChart/utils';
import { AxisHeader } from '#/src/components/visualizations/Chart/AxisHeader';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { AxisSettingsSection } from '#/src/components/visualizations/Chart/settings/AxisSettings';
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
    parentWidth?: number;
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
    parentWidth,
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

  const logAxisScale = useMemo(
    () =>
      scaleLog({
        nice: true,
        round: true,
        clamp: true,
        domain: [0.1, 100],
        range: scale?.range()
      }),
    [scale]
  );

  const axisScale = useMemo(
    () =>
      scaleLinear({
        domain: [0, 100],
        range: scale?.range()
      }),
    [scale]
  );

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

  const label = !fields ? null : (
    <Label
      type={type}
      fields={fields}
      parentWidth={parentWidth}
      focusedXAxisKey={focusedXAxisKey}
      columnColorScale={columnColorScale}
    />
  );

  return (
    <motion.div
      className={classNames('relative z-30', className)}
      transition={{ duration: 0.3, delay: 0.3 }}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { delay: 0 } }}
    >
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
              showPlaceholder
                ? 'opacity-0'
                : focusedXAxisKey && !axisKeys?.includes(focusedXAxisKey)
                  ? `opacity-30`
                  : ''
            )
          }}
          scale={finalScale}
          tickFormat={tickFormat}
          {...rest}
        />
      </svg>
    </motion.div>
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

const Label: React.FC<{
  type: AxisAssignmentGroup;
  fields: ModelField[];
  parentWidth: number;
  focusedXAxisKey: string;
  columnColorScale: ColorScale;
}> = (props) => {
  const { type, fields, parentWidth, focusedXAxisKey, columnColorScale } = props;

  const focusedField = fields.find((field) => field.propertyName === focusedXAxisKey);

  const limit = parentWidth > 600 ? 2 : 1;
  const shownItems = fields.slice(0, limit);
  const hiddenItems = fields.slice(limit);

  const labelItems = [
    ...shownItems.reduce<string[]>((acc, field) => [...acc, field.name], []),
    hiddenItems.length ? `and ${hiddenItems.length} more` : ''
  ].filter(Boolean);

  return (
    <div
      className={classNames(
        'flex items-center gap-x-2 truncate',
        'max-w-[40vw]',
        type === 1 ? 'flex-row-reverse' : ''
      )}
    >
      <div className={'flex flex-1 items-center'}>
        {fields.map((field, i) => (
          <div
            key={field.propertyName}
            className={classNames(
              'flex items-center transition-opacity delay-300 duration-300 relative',
              type === 1 ? 'flex-row-reverse' : '',
              !focusedXAxisKey || field.propertyName === focusedXAxisKey
                ? 'opacity-100 z-10'
                : focusedField
                  ? 'opacity-80 z-0'
                  : focusedXAxisKey
                    ? 'opacity-50 z-0'
                    : ''
            )}
          >
            {columnColorScale ? (
              <MetricLabelIcon
                size={'xs'}
                propertyName={field.propertyName}
                colorScale={columnColorScale}
                className={classNames(
                  'outline outline-white',
                  type === 0 ? '-mr-[2px]' : '-ml-[2px]'
                )}
              />
            ) : null}
          </div>
        ))}
      </div>
      {labelItems?.length ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: !focusedXAxisKey || focusedField ? 1 : 0.5 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className={classNames(
            `truncate group-hover/header:w-fit group-hover/header:${type === 0 ? 'ml-2' : 'mr-2'} group-hover/header:opacity-100`
          )}
        >
          <span>
            {[
              ...shownItems.reduce<string[]>((acc, field) => [...acc, field.name], []),
              hiddenItems.length ? `and ${hiddenItems.length} more` : ''
            ]
              .filter(Boolean)
              .join(', ')}
          </span>
        </motion.div>
      ) : null}
    </div>
  );
};
