import { format } from 'date-fns';
import React from 'react';
import { formatDateRange } from '#/packages/ui';
import {
  ChartTooltip,
  SummaryItem,
  SummaryItemDiff
} from '#/src/components/visualizations/Chart/ChartTooltip';
import { SummaryField, getFieldLabel } from '#/src/components/visualizations/LineChart/utils';
import { useModelFields } from '#/src/hooks/useModelFields';
import { TimeBucket } from '#/src/types/AdBreakdownModel';
import { FieldRenderFormat } from '#/src/types/ModelField';

export const LineChartTooltip = (props) => {
  const {
    tooltipOpen,
    tooltipData,
    tooltipLeft,
    tooltipTop,
    xKey,
    yKey,
    label,
    series,
    timeBucket,
    colorScale,
    adsAccount,
    includeThumbnail
  } = props;

  const { modelFieldsMap } = useModelFields(adsAccount?.id);
  const currency = adsAccount?.currency || 'USD';

  const yField = modelFieldsMap?.get(yKey);

  const summary = tooltipData?.summary || {};

  const prevData = series.find((s) => s.key === tooltipData?.key)?.[tooltipData?.index - 1];

  const dateLabel =
    tooltipData?.[xKey] &&
    (timeBucket !== TimeBucket.DAILY && prevData?.[xKey] && prevData?.[xKey] !== tooltipData?.[xKey]
      ? formatDateRange(new Date(prevData?.[xKey]), new Date(tooltipData?.[xKey]), {
          month: 'long',
          day: 'numeric'
        })
      : format(tooltipData?.[xKey], 'EEE MMM dd, yyyy'));

  return (
    <ChartTooltip
      isOpen={tooltipOpen}
      place={'bottom'}
      positionStrategy={'fixed'}
      position={{
        x: tooltipLeft || 0,
        y: (tooltipTop || 0) + 10
      }}
      breakDown={tooltipData?.key}
      adsCount={tooltipData?.countAdId}
      thumbnailUrl={tooltipData?.thumbnailUrl}
      includeThumbnail={includeThumbnail}
      colorScale={colorScale}
    >
      <div className={'space-y-2'}>
        <div className={'flex items-center gap-x-1'}>
          <span className={'text-gray-500 text-sm'}>{dateLabel}</span>
        </div>

        <div className={'space-y-1'}>
          <div className={'flex items-center gap-x-1'}>
            <div className={'grow'}>{label}</div>
            <div>
              {tooltipData &&
                modelFieldsMap &&
                getFieldLabel(yKey, tooltipData?.[yKey], modelFieldsMap, currency)}
            </div>
          </div>

          {summary?.[SummaryField.FROM_PREV_FRAME] ? (
            <SummaryItemDiff
              label={`${timeBucket === TimeBucket.DAILY ? 'Day' : timeBucket === TimeBucket.WEEKLY ? 'Week' : 'Month'} Change`}
              value={summary[SummaryField.FROM_PREV_FRAME]}
              format={FieldRenderFormat.PERCENTAGE}
              shouldBePositive={!yField?.name.startsWith('cost')}
            />
          ) : null}

          {summary?.[SummaryField.OF_FRAME_TOTAL] ? (
            <SummaryItem
              label={`Of ${timeBucket === TimeBucket.DAILY ? 'Daily' : timeBucket === TimeBucket.WEEKLY ? 'Weekly' : 'Monthly'}'s Total`}
              value={summary[SummaryField.OF_FRAME_TOTAL]}
              format={FieldRenderFormat.PERCENTAGE}
            />
          ) : null}

          {summary?.[SummaryField.OF_GROUP_TOTAL] ? (
            <SummaryItem
              label={`Of Group's Total`}
              value={summary[SummaryField.OF_GROUP_TOTAL]}
              format={FieldRenderFormat.PERCENTAGE}
            />
          ) : null}
        </div>
      </div>
    </ChartTooltip>
  );
};
