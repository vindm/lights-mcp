import { CalendarIcon } from '@heroicons/react/24/outline';
import { format } from 'date-fns';
import React, { useContext, useMemo } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { FieldRenderFormat, ModelField } from '#/packages/model-field/types/ModelField';
import { formatDateRange } from '#/packages/ui';
import { MetricsList } from '#/src/components/metrics/MetricsList';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import {
  ChartTooltip,
  SummaryItem,
  SummaryItemDiff
} from '#/src/components/visualizations/Chart/ChartTooltip';
import { DatumSummary, SummaryField } from '#/src/components/visualizations/LineChart/utils';
import { TimeBucket } from '#/src/types/AdBreakdownModel';

export const LineChartTooltip = (props) => {
  const {
    tooltipOpen,
    tooltipData,
    tooltipLeft,
    tooltipTop,
    breakdown,
    xKey,
    yKey,
    series,
    timeBucket,
    colorScale,
    xColorScale,
    includeThumbnail
  } = props;

  const { adsAccountIds, currency, dateRange, compareDateRange } = useContext(ChartContext);
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const nextData = series.find((s) => s.key === tooltipData?.key)?.[tooltipData?.index + 1];

  const dateLabel =
    tooltipData?.[xKey] &&
    (timeBucket !== TimeBucket.DAILY && nextData?.[xKey] !== tooltipData?.[xKey]
      ? formatDateRange(
          new Date(tooltipData?.[xKey]),
          new Date(nextData?.[xKey] || dateRange.period.end),
          {
            month: 'short',
            day: 'numeric'
          }
        )
      : format(tooltipData?.[xKey], 'EEE MMM dd, yyyy'));

  const compareDateLabel =
    compareDateRange?.period &&
    tooltipData?.[xKey] &&
    tooltipData?.previousPeriod?.[xKey] &&
    (timeBucket !== TimeBucket.DAILY &&
    nextData?.previousPeriod?.[xKey] !== tooltipData?.previousPeriod?.[xKey]
      ? formatDateRange(
          new Date(tooltipData?.previousPeriod?.[xKey]),
          new Date(nextData?.previousPeriod?.[xKey] || compareDateRange.period.end),
          {
            month: 'short',
            day: 'numeric'
          }
        )
      : format(tooltipData?.previousPeriod?.[xKey], 'EEE MMM dd, yyyy'));

  const items = useMemo(() => {
    const prevValue = tooltipData?.previousPeriod?.[yKey];
    const positive = !yKey.startsWith('cost')
      ? tooltipData?.[yKey] > prevValue
      : tooltipData?.[yKey] < prevValue;

    return tooltipData
      ? [
          {
            key: yKey,
            value: tooltipData[yKey],
            compareValue: prevValue,
            positive: positive,
            children: compareDateRange ? null : (
              <Summary
                field={modelFieldsMap?.get(yKey)}
                summary={tooltipData.summary}
                timeBucket={timeBucket}
              />
            )
          }
        ]
      : [];
  }, [tooltipData, modelFieldsMap, yKey, timeBucket]);

  return (
    <ChartTooltip
      noArrow
      isOpen={tooltipOpen}
      place={'bottom'}
      positionStrategy={'fixed'}
      position={{
        x: tooltipLeft || 0,
        y: (tooltipTop || 0) + 10
      }}
      breakDown={tooltipData?.key}
      breakdownField={modelFieldsMap?.get(breakdown)}
      adsCount={tooltipData?.countAdId}
      thumbnailUrl={tooltipData?.thumbnailUrl}
      data={tooltipData}
      includeThumbnail={includeThumbnail}
      colorScale={colorScale}
    >
      <div className={'pt-1'}>
        <div className={'flex items-center gap-x-1.5'}>
          <CalendarIcon className={'w-3 h-3 -ml-0.5 text-gray-500'} />
          <span>
            <span className={'text-gray-500 text-xs'}>{dateLabel}</span>
            {compareDateLabel ? <span className={'text-gray-500 text-xs'}> vs. </span> : null}
            {compareDateLabel ? (
              <span className={'text-gray-500 text-xs'}>{compareDateLabel}</span>
            ) : null}
          </span>
        </div>

        <MetricsList
          className={'[&>*:first-child]:pt-2'}
          items={items}
          focusedKey={items[0]?.key}
          currency={currency}
          modelFieldsMap={modelFieldsMap}
          colorScale={xColorScale}
          size={'sm'}
        />
      </div>
    </ChartTooltip>
  );
};

const Summary: React.FC<{
  field?: ModelField;
  summary: DatumSummary;
  timeBucket: TimeBucket;
}> = React.memo((props) => {
  const { field, summary, timeBucket } = props;

  return (
    <div className={'pl-4 space-y-1 mt-1'}>
      {typeof summary?.[SummaryField.FROM_COMPARE] === 'number' ? (
        <SummaryItemDiff
          label={`Change`}
          value={summary[SummaryField.FROM_COMPARE]}
          format={FieldRenderFormat.PERCENTAGE}
          shouldBePositive={!field?.name.startsWith('cost')}
        />
      ) : null}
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
});
