import { AxisLeft, AxisRendererProps, AxisRight, SharedAxisProps } from '@visx/axis';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useContext, useState } from 'react';
import { classNames } from '#/packages/ui';
import { AxisHeader } from '#/src/components/visualizations/Chart/AxisHeader';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartYAxisLabel } from '#/src/components/visualizations/Chart/ChartYAxisLabel';
import { ChartYAxisSettingsDropdown } from '#/src/components/visualizations/Chart/settings/ChartYAxisSettingsDropdown';
import {
  ColorScale,
  axisLineClassName,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';
import { ModelField } from '#/src/types/ModelField';

const axisComponentByAxisGroup: Record<AxisAssignmentGroup, React.FC<SharedAxisProps<any>>> = {
  [0]: AxisLeft,
  [1]: AxisRight
};

const tickLineProps = { className: tickLineClassName };
const tickLabelProps = { className: tickLabelClassName };

export const ChartYAxis: React.FC<
  Partial<Omit<AxisRendererProps<any>, 'label'>> & {
    type?: AxisAssignmentGroup;
    scale: AxisRendererProps<any>['scale'];
    axisKeys?: string[];
    tickValues?: any[];
    focusedXAxisKey?: string;
    columnColorScale?: ColorScale;
    rowColorScale?: ColorScale;
    settingsModel?: AdBreakdownChartSettingsModel;
    height: number;
    width: number;
    parentWidth?: number;
    top?: number;
    left?: number;
    bottom?: number;
    showPlaceholder?: boolean;
    className?: string;
  }
> = (props) => {
  const {
    type = 0,
    scale,
    axisKeys,
    tickValues,
    tickFormat,
    columnColorScale,
    rowColorScale,
    settingsModel,
    top = 0,
    left = 0,
    bottom = 0,
    width,
    height,
    parentWidth,
    focusedXAxisKey,
    showPlaceholder,
    className,
    ...rest
  } = props;

  const AxisComponent = axisComponentByAxisGroup[type] || AxisLeft;

  const { adsAccountId, setDisableToolTip } = useContext(ChartContext);
  const { modelFieldsMap } = useModelFields(adsAccountId);

  const [open, setOpen] = useState(false);

  console.log(axisKeys);

  const fields = axisKeys?.map((key) => modelFieldsMap?.get(key)).filter(Boolean) as ModelField[];

  const label = !fields?.length ? (
    'No fields'
  ) : (
    <ChartYAxisLabel
      type={type}
      fields={fields}
      parentWidth={parentWidth}
      focusedXAxisKey={focusedXAxisKey}
      columnColorScale={columnColorScale}
    />
  );

  return (
    <AnimatePresence>
      {scale || open ? (
        <motion.div
          className={classNames(
            'flex flex-col relative z-30',
            type === 0 ? 'items-start' : 'items-end',
            className
          )}
          transition={{ duration: 0.3 }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: showPlaceholder
              ? 0
              : focusedXAxisKey && !axisKeys?.includes(focusedXAxisKey)
                ? 0.3
                : 1
          }}
          exit={{ opacity: 0 }}
        >
          <AxisHeader
            top={top}
            type={type}
            align={'side'}
            label={
              settingsModel ? (
                <ChartYAxisSettingsDropdown
                  open={open}
                  onOpenChange={(isOpen) => {
                    setOpen(isOpen);
                  }}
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
          <div className={'relative bg-white'} style={{ width, height: height - bottom + 10 }}>
            <AnimatePresence>
              {scale ? (
                <motion.svg
                  className={classNames('absolute top-0 bottom-0 shrink-0', {
                    'right-0': type === 1,
                    'left-0': type === 0
                  })}
                  width={width}
                  height={height}
                  viewBox={`0 0 ${width} ${height}`}
                  transition={{ duration: 0.3 }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <AxisComponent
                    top={top}
                    left={left}
                    scale={scale}
                    tickValues={tickValues}
                    tickFormat={tickFormat}
                    axisLineClassName={axisLineClassName}
                    tickLineProps={tickLineProps}
                    tickLabelProps={tickLabelProps}
                    {...rest}
                  />
                </motion.svg>
              ) : null}
            </AnimatePresence>
          </div>
          <div
            className={classNames(
              'from-white via-white to-transparent',
              type === 0
                ? 'w-3 bg-gradient-to-r from-0% via-0% to-100%'
                : 'w-full bg-gradient-to-l from-0% via-50% to-100%'
            )}
            style={{ height: bottom - 10 }}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
