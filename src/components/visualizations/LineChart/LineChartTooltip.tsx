import { CalendarIcon } from '@heroicons/react/24/outline';
import { format } from 'date-fns';
import { AnimatePresence } from 'framer-motion';
import React, { useContext, useMemo } from 'react';
import { useModelAdsAccounts } from '#/packages/model/hooks/AdBreakdownModel/useModelAdsAccount';
import { TimeBucket } from '#/packages/model/types/AdBreakdownModel';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { normalizeBreakdownTitle } from '#/packages/model-field/utils/normalizeBreakdownTitle';
import { formatDateRange } from '#/packages/ui';
import { MetricsList } from '#/src/components/metrics/MetricsList';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartTooltip } from '#/src/components/visualizations/Chart/ChartTooltip';
import { LineChartTooltipSummary } from '../Chart/ChartTooltipSummary';

export const LineChartTooltip = ({
  tooltipOpen,
  tooltipData,
  tooltipLeft,
  tooltipTop,
  breakdowns,
  yKeys,
  series,
  timeBucket,
  colorScale,
  xColorScale,
  includeThumbnail,
  focusedKey
}) => {
  const { id, adsAccountIds, currency, dateRange, compareDateRange } = useContext(ChartContext);
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);
  const adsAccounts = useModelAdsAccounts(id, adsAccountIds);

  const withCompare = Boolean(compareDateRange);
  const collapsible = !withCompare && yKeys.filter((key) => !key.includes('-prev')).length >= 3;

  const nextData = series.find((s) => s.key === tooltipData?.key)?.[tooltipData?.index + 1];

  const dateLabel =
    tooltipData?.x &&
    (timeBucket !== TimeBucket.DAILY && nextData?.x !== tooltipData?.x
      ? formatDateRange(new Date(tooltipData?.x), new Date(nextData?.x || dateRange?.period.end), {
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
    if (!tooltipData) return [];

    // Find all data points at the same x position across all series
    const allDataAtPosition = series.flatMap((seriesData) =>
      seriesData.filter((point) => point.x === tooltipData.x)
    );

    return yKeys.map((key) => {
      // Find the data point for this specific metric (yKey)
      const dataForMetric = allDataAtPosition.find((point) => point.yKey === key);

      return {
        key: key,
        value: dataForMetric?.y ?? tooltipData.y,
        compareValue: dataForMetric?.prev?.y ?? tooltipData?.prev?.y,
        children: withCompare ? null : (
          <AnimatePresence>
            {!collapsible || key === focusedKey ? (
              <LineChartTooltipSummary
                field={modelFieldsMap?.get(key)}
                summary={dataForMetric?.summary ?? tooltipData.summary}
                timeBucket={timeBucket}
                collapsible={collapsible}
              />
            ) : null}
          </AnimatePresence>
        )
      };
    });
  }, [
    tooltipData,
    series,
    yKeys,
    withCompare,
    collapsible,
    focusedKey,
    modelFieldsMap,
    timeBucket
  ]);

  // Use the metric key from tooltipData instead of the series-focused key
  const focusedMetricKey = tooltipData?.yKey;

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
      label={normalizeBreakdownTitle({
        keys: breakdowns,
        data: tooltipData,
        adsAccounts
      })}
      includeThumbnail={includeThumbnail}
      colorScale={colorScale}
      contentClassName={withCompare ? 'w-[350px]' : ''}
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
          focusedKey={focusedMetricKey}
          currency={currency}
          modelFieldsMap={modelFieldsMap}
          colorScale={xColorScale}
          size={'sm'}
          collapsible={collapsible}
        />
      </div>
    </ChartTooltip>
  );
};
