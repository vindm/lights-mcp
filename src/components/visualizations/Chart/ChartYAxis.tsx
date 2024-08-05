import { AxisLeft, AxisRendererProps, AxisRight, SharedAxisProps } from '@visx/axis';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useContext, useState } from 'react';
import { classNames } from '#/packages/ui';
import { ChartAxisHeader } from '#/src/components/visualizations/Chart/ChartAxisHeader';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartYAxisLabel } from '#/src/components/visualizations/Chart/ChartYAxisLabel';
import { ChartYAxisSettingsDropdown } from '#/src/components/visualizations/Chart/settings/ChartYAxisSettingsDropdown';
import { OffsetConfig } from '#/src/components/visualizations/Chart/types';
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
    cover?: boolean;
    className?: string;
    offset?: OffsetConfig;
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
    cover,
    className,
    offset = {},
    ...rest
  } = props;

  const AxisComponent = axisComponentByAxisGroup[type] || AxisLeft;

  const { adsAccountId, setDisableToolTip } = useContext(ChartContext);
  const { modelFieldsMap } = useModelFields(adsAccountId);

  const [open, setOpen] = useState(false);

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
          transition={{ duration: 0.3, delay: 0.3 }}
          initial={{ opacity: 0, transition: { delay: 0 } }}
          animate={{
            opacity: showPlaceholder
              ? 0.3
              : focusedXAxisKey && !axisKeys?.includes(focusedXAxisKey)
                ? 0.3
                : 1
          }}
          exit={{ opacity: 0 }}
        >
          <ChartAxisHeader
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
          <div className={'relative bg-white'} style={{ width, height: height - bottom + 4 }}>
            {scale ? (
              <svg
                className={classNames('shrink-0', {
                  'right-0': type === 1,
                  'left-0': type === 0
                })}
                width={width}
                height={height}
                viewBox={`0 0 ${width} ${height}`}
              >
                <AxisComponent
                  top={top - (offset.top || 0)}
                  left={left}
                  scale={scale}
                  tickValues={tickValues}
                  tickFormat={tickFormat}
                  axisLineClassName={axisLineClassName}
                  tickLineProps={tickLineProps}
                  tickLabelProps={tickLabelProps}
                  {...rest}
                />
              </svg>
            ) : null}
          </div>
          <div
            className={classNames(
              'left-0 from-white via-white to-transparent from-0% via-50% to-100%',
              type === 0 ? 'bg-gradient-to-r' : 'bg-gradient-to-l',
              !cover ? 'w-3' : 'w-full'
            )}
            style={{ height: bottom - 30 }}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
