import { motion } from 'framer-motion';
import React from 'react';
import { TimeBucket } from '#/packages/model/types/AdBreakdownModel';
import {
  FieldGoalDirection,
  FieldRenderFormat,
  ModelField
} from '#/packages/model-field/types/ModelField';
import { classNames } from '#/packages/ui';
import { SummaryItem, SummaryItemDiff } from '#/src/components/visualizations/Chart/ChartTooltip';
import { DatumSummary, SummaryField } from '#/src/components/visualizations/LineChart/utils';

export const BarChartTooltipSummary: React.FC<{
  field?: ModelField;
  diffFromTotal: number | null;
  diffFromStack: number | null;
  diffFromAverage: number | null;
  diffFromCompare: number | null;
  className?: string;
  collapsible?: boolean;
}> = React.memo(
  ({
    field,
    diffFromTotal,
    diffFromStack,
    diffFromAverage,
    diffFromCompare,
    className,
    collapsible = false
  }) => {
    return (
      <motion.div
        className={classNames('pl-4 space-y-1 overflow-hidden', className)}
        transition={{
          delay: 0.5,
          duration: 0.3
        }}
        initial={{
          height: collapsible ? 0 : 'auto',
          opacity: collapsible ? 0 : 1,
          marginTop: collapsible ? 0 : '4px',
          marginBottom: collapsible ? 0 : '4px'
        }}
        exit={collapsible ? { height: 0, opacity: 0, marginTop: 0, marginBottom: 0 } : undefined}
        animate={{
          height: collapsible ? 'auto' : undefined,
          opacity: 1,
          marginTop: '4px',
          marginBottom: '4px'
        }}
      >
        {typeof diffFromCompare === 'number' ? (
          <SummaryItemDiff
            label={'Change'}
            value={diffFromCompare}
            format={FieldRenderFormat.PERCENTAGE}
            shouldBePositive={field?.goalDirection === FieldGoalDirection.HIGHER}
          />
        ) : null}
        {typeof diffFromAverage === 'number' ? (
          <SummaryItemDiff
            label={'From Average'}
            value={diffFromAverage}
            format={FieldRenderFormat.PERCENTAGE}
            shouldBePositive={field?.goalDirection === FieldGoalDirection.HIGHER}
          />
        ) : null}
        {typeof diffFromTotal === 'number' ? (
          <SummaryItem
            label={'Of Total'}
            value={diffFromTotal}
            format={FieldRenderFormat.PERCENTAGE}
          />
        ) : null}
        {typeof diffFromStack === 'number' ? (
          <SummaryItem
            label={'Of Stack'}
            value={diffFromStack}
            format={FieldRenderFormat.PERCENTAGE}
          />
        ) : null}
      </motion.div>
    );
  }
);

export const LineChartTooltipSummary: React.FC<{
  field?: ModelField;
  summary: DatumSummary;
  timeBucket: TimeBucket;
  collapsible?: boolean;
  className?: string;
}> = React.memo(({ field, summary, timeBucket, collapsible = false, className }) => {
  return (
    <motion.div
      className={classNames('pl-4 space-y-1 overflow-hidden', className)}
      transition={{
        delay: 0.5,
        duration: 0.3
      }}
      initial={{
        height: collapsible ? 0 : 'auto',
        opacity: collapsible ? 0 : 1,
        marginTop: collapsible ? 0 : '4px',
        marginBottom: collapsible ? 0 : '4px'
      }}
      exit={collapsible ? { height: 0, opacity: 0, marginTop: 0, marginBottom: 0 } : undefined}
      animate={{
        height: collapsible ? 'auto' : undefined,
        opacity: 1,
        marginTop: '4px',
        marginBottom: '4px'
      }}
    >
      {typeof summary?.[SummaryField.FROM_COMPARE] === 'number' ? (
        <SummaryItemDiff
          label={`Change`}
          value={summary[SummaryField.FROM_COMPARE]}
          format={FieldRenderFormat.PERCENTAGE}
          shouldBePositive={field?.goalDirection === FieldGoalDirection.HIGHER}
        />
      ) : null}
      {typeof summary?.[SummaryField.FROM_PREV_FRAME] === 'number' ? (
        <SummaryItemDiff
          label={`${timeBucket === TimeBucket.DAILY ? 'Day' : timeBucket === TimeBucket.WEEKLY ? 'Week' : 'Month'} Change`}
          value={summary[SummaryField.FROM_PREV_FRAME]}
          format={FieldRenderFormat.PERCENTAGE}
          shouldBePositive={field?.goalDirection === FieldGoalDirection.HIGHER}
        />
      ) : null}

      {typeof summary?.[SummaryField.OF_FRAME_TOTAL] === 'number' ? (
        <SummaryItem
          label={`Of ${timeBucket === TimeBucket.DAILY ? 'Daily' : timeBucket === TimeBucket.WEEKLY ? 'Weekly' : 'Monthly'}'s Total`}
          value={summary[SummaryField.OF_FRAME_TOTAL]}
          format={FieldRenderFormat.PERCENTAGE}
        />
      ) : null}

      {typeof summary?.[SummaryField.OF_GROUP_TOTAL] === 'number' ? (
        <SummaryItem
          label={`Of Group's Total`}
          value={summary[SummaryField.OF_GROUP_TOTAL]}
          format={FieldRenderFormat.PERCENTAGE}
        />
      ) : null}
    </motion.div>
  );
});
