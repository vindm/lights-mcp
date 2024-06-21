import { CalendarIcon } from '@heroicons/react/24/outline';
import { format } from 'date-fns';
import React, { useMemo } from 'react';
import { classNames, formatDateRange } from '#/packages/ui';
import { MetricsList } from '#/src/components/metrics/MetricsList';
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
    xColorScale,
    adsAccount,
    includeThumbnail
  } = props;

  const { modelFieldsMap } = useModelFields(adsAccount?.id);
  const currency = adsAccount?.currency || 'USD';

  const prevData = series.find((s) => s.key === tooltipData?.key)?.[tooltipData?.index - 1];

  const dateLabel =
    tooltipData?.[xKey] &&
    (timeBucket !== TimeBucket.DAILY && prevData?.[xKey] && prevData?.[xKey] !== tooltipData?.[xKey]
      ? formatDateRange(new Date(prevData?.[xKey]), new Date(tooltipData?.[xKey]), {
          month: 'long',
          day: 'numeric'
        })
      : format(tooltipData?.[xKey], 'EEE MMM dd, yyyy'));

  const items = useMemo(
    () =>
      tooltipData
        ? [
            {
              key: yKey,
              value: tooltipData[yKey],
              children: (
                <Summary
                  field={modelFieldsMap?.get(yKey)}
                  summary={tooltipData.summary}
                  timeBucket={timeBucket}
                />
              )
            }
          ]
        : [],
    [tooltipData, modelFieldsMap, yKey, timeBucket]
  );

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
      <div className={'pt-1'}>
        <div className={'flex items-center gap-x-1'}>
          <span className={'text-gray-500 text-xs'}>{dateLabel}</span>
        </div>

        <MetricsList
          className={classNames('-mb-2', '[&>*:first-child]:pt-2')}
          items={items}
          focusedKey={items[0]?.key}
          adsAccount={adsAccount}
          colorScale={xColorScale}
          size={'xs'}
        />
      </div>
    </ChartTooltip>
  );
};

const Summary = (props) => {
  const { field, summary, timeBucket } = props;

  return (
    <div className={'pl-4 space-y-1 mt-1'}>
      {typeof summary?.[SummaryField.FROM_PREV_FRAME] === 'number' ? (
        <SummaryItemDiff
          label={`${timeBucket === TimeBucket.DAILY ? 'Day' : timeBucket === TimeBucket.WEEKLY ? 'Week' : 'Month'} Change`}
          value={summary[SummaryField.FROM_PREV_FRAME]}
          format={FieldRenderFormat.PERCENTAGE}
          shouldBePositive={!field?.name.startsWith('cost')}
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
    </div>
  );
};
