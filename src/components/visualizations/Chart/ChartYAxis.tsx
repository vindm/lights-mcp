import { AxisLeft, AxisRendererProps, AxisRight, SharedAxisProps } from '@visx/axis';
import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import { OffsetConfig } from '#/src/components/visualizations/Chart/types';
import {
  axisLineClassName,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';
import { AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';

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
    height: number;
    width: number;
    top?: number;
    left?: number;
    bottom?: number;
    isStatic?: boolean;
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
    top = 0,
    left = 0,
    bottom = 0,
    width,
    height,
    focusedXAxisKey,
    showPlaceholder,
    cover,
    className,
    offset = {},
    ...rest
  } = props;

  const AxisComponent = axisComponentByAxisGroup[type] || AxisLeft;

  return (
    <AnimatePresence>
      {scale ? (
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
                ? 0
                : 1
          }}
          exit={{ opacity: 0 }}
        >
          <div
            className={'relative bg-white pointer-events-none'}
            style={{ width, height: height - bottom + 4 }}
          >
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
                  {...rest}
                  top={top - (offset.top || 0)}
                  left={left}
                  scale={scale}
                  tickValues={tickValues}
                  tickFormat={tickFormat}
                  axisLineClassName={axisLineClassName}
                  tickLineProps={tickLineProps}
                  tickLabelProps={tickLabelProps}
                  numTicks={Math.max(Math.round(height / 80), 2)}
                />
              </svg>
            ) : null}
          </div>
          <div
            data-testid={'chart-axis-blur'}
            className={classNames(
              'absolute bottom-0 translate-y-full left-0 from-white via-white to-transparent from-0% via-50% to-100%',
              type === 0 ? 'bg-gradient-to-r' : 'bg-gradient-to-l',
              !cover ? 'w-3' : 'w-full'
            )}
            style={{ height: bottom - 23 }}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
