import { CalendarIcon } from '@heroicons/react/24/outline';
import { format } from 'date-fns';
import React, { useContext, useMemo } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { FieldRenderFormat, ModelField } from '#/packages/model-field/types/ModelField';
import { normalizeBreakdownTitle } from '#/packages/model-field/utils/normalizeBreakdownTitle';
import { formatDateRange } from '#/packages/ui';
import { MetricsList } from '#/src/components/metrics/MetricsList';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import {
  ChartTooltip,
  SummaryItem,
  SummaryItemDiff
} from '#/src/components/visualizations/Chart/ChartTooltip';
import { DatumSummary, SummaryField } from '#/src/components/visualizations/LineChart/utils';
import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
import { TimeBucket } from '#/src/types/AdBreakdownModel';

export const LineChartTooltip = (props) => {
  const {
    tooltipOpen,
    tooltipData,
    tooltipLeft,
    tooltipTop,
    breakdowns,
    xKey,
    yKey,
    series,
    timeBucket,
    colorScale,
    xColorScale,
    includeThumbnail
  } = props;

  const { id, adsAccountIds, currency, dateRange, compareDateRange } = useContext(ChartContext);
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);
  const adsAccounts = useModelAdsAccounts(id, adsAccountIds);

  const nextData = series.find((s) => s.key === tooltipData?.key)?.[tooltipData?.index + 1];

  const dateLabel =
    tooltipData?.x &&
    (timeBucket !== TimeBucket.DAILY && nextData?.x !== tooltipData?.x
      ? formatDateRange(new Date(tooltipData?.x), new Date(nextData?.x || dateRange.period.end), {
          month: 'short',
          day: 'numeric'
        })
      : format(tooltipData?.x, 'EEE MMM dd, yyyy'));

  const compareDateLabel =
    compareDateRange?.period &&
    tooltipData?.x &&
    tooltipData?.prev?.x &&
    (timeBucket !== TimeBucket.DAILY && nextData?.prev?.x !== tooltipData?.prev?.x
      ? formatDateRange(
          new Date(tooltipData?.prev?.x),
          new Date(nextData?.prev?.x || compareDateRange.period.end),
          {
            month: 'short',
            day: 'numeric'
          }
        )
      : format(tooltipData?.prev?.x, 'EEE MMM dd, yyyy'));

  const items = useMemo(() => {
    const prevValue = tooltipData?.prev?.y;
    const positive = !yKey?.startsWith('cost')
      ? tooltipData?.y > prevValue
      : tooltipData?.y < prevValue;

    return tooltipData
      ? [
          {
            key: yKey,
            value: tooltipData.y,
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
      adsCount={tooltipData?.countAdId}
      thumbnailUrl={tooltipData?.thumbnailUrl}
      data={tooltipData}
      label={normalizeBreakdownTitle({
        keys: breakdowns,
        data: tooltipData,
        adsAccounts
      })}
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
          shouldBePositive={!field?.name?.startsWith('cost')}
        />
      ) : null}
      {typeof summary?.[SummaryField.FROM_PREV_FRAME] === 'number' ? (
        <SummaryItemDiff
          label={`${timeBucket === TimeBucket.DAILY ? 'Day' : timeBucket === TimeBucket.WEEKLY ? 'Week' : 'Month'} Change`}
          value={summary[SummaryField.FROM_PREV_FRAME]}
          format={FieldRenderFormat.PERCENTAGE}
          shouldBePositive={!field?.name?.startsWith('cost')}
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
