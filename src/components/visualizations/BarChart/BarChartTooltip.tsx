import { CalendarIcon } from '@heroicons/react/24/outline';
import { AnimatePresence } from 'framer-motion';
import React, { memo, useMemo } from 'react';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { AdBreakdownSpecsPeriod } from '#/packages/model/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { Breakdown } from '#/packages/model-field';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { classNames, formatDateRange } from '#/packages/ui';
import { MetricsList } from '#/src/components/metrics/MetricsList';
import { BarGroup } from '#/src/components/visualizations/BarChart/series/types';
import { ColorScale, buildDataAxisKey } from '#/src/components/visualizations/utils';
import { ChartTooltip } from '../Chart/ChartTooltip';
import { BarChartTooltipSummary } from '../Chart/ChartTooltipSummary';

export const BarChartTooltip: React.FC<{
  data: AdBreakdownResult['result'];
  xKeys: string[];
  isOpen: boolean;
  stacked?: boolean;
  includeThumbnail?: boolean;
  shouldIncludeThumbnail?: boolean;
  colorScale: ColorScale;
  xColorScale: ColorScale;
  tooltipLeft: number;
  tooltipTop: number;
  barGroup?: BarGroup;
  focusedKey?: any;
  focusedSeriesAxisKey?: any;
  adsAccountIds: string[];
  currency: string;
  dateRange: { period: AdBreakdownSpecsPeriod; timeRangeType: TIME_RANGE_TYPE };
  compareDateRange: { period: AdBreakdownSpecsPeriod; timeRangeType: TIME_RANGE_TYPE };
}> = memo((props) => {
  const {
    isOpen,
    stacked,
    tooltipLeft,
    tooltipTop,
    data,
    barGroup = {} as BarGroup,
    colorScale,
    xColorScale,
    shouldIncludeThumbnail,
    xKeys,
    focusedKey,
    adsAccountIds,
    currency,
    dateRange,
    compareDateRange
  } = props;

  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const { countAdId, thumbnailUrl } = data?.[barGroup?.index] || {};

  const breakDown = buildDataAxisKey(data[barGroup?.index], xKeys);

  const metrics = useMemo(
    () => barGroup?.barStacks?.map((stack) => stack.bars).flat() || [],
    [barGroup?.barStacks]
  );
  const summary = barGroup.summary;
  const withCompare = Boolean(compareDateRange);
  const collapsible = !withCompare && metrics.filter((m) => !m.key.includes('-prev')).length >= 3;

  const metricsWithCompare = useMemo(
    () =>
      metrics
        .map((metric) => {
          if (metric.key.includes('-prev')) {
            return null;
          }

          const prevValue = metrics.find((it) => it.key === `${metric.key}-prev`)?.value;

          return {
            ...metric,
            compareValue: prevValue
          };
        })
        .filter(Boolean),
    [metrics]
  );

  const dateLabel = dateRange?.period
    ? formatDateRange(new Date(dateRange.period.start), new Date(dateRange.period.end), {
        month: 'short',
        day: 'numeric'
      })
    : null;

  const compareDateLabel = compareDateRange?.period
    ? formatDateRange(
        new Date(compareDateRange.period.start),
        new Date(compareDateRange.period.end),
        {
          month: 'short',
          day: 'numeric'
        }
      )
    : null;

  const items = useMemo(
    () =>
      metricsWithCompare.map((item) => ({
        key: item?.key,
        value: item?.value,
        compareValue: item?.compareValue,
        countAdId: item?.countAdId,
        children: withCompare ? null : (
          <AnimatePresence>
            {(!collapsible || item?.key === focusedKey) && item ? (
              <BarChartTooltipSummary
                key={item?.key}
                field={modelFieldsMap?.get(item?.key)}
                collapsible={collapsible}
                diffFromCompare={
                  item?.compareValue === 0
                    ? 0
                    : item?.compareValue
                      ? (item?.value - item?.compareValue) / item?.compareValue
                      : null
                }
                diffFromTotal={summary?.totals?.[item.key]}
                diffFromStack={stacked ? summary?.totalsByGroup?.[item.key] : null}
                diffFromAverage={summary?.averages?.[item.key]}
              />
            ) : null}
          </AnimatePresence>
        )
      })),
    [
      metricsWithCompare,
      withCompare,
      collapsible,
      focusedKey,
      modelFieldsMap,
      summary?.totals,
      summary?.totalsByGroup,
      summary?.averages,
      stacked
    ]
  );

  return (
    <ChartTooltip
      noArrow
      positionStrategy={'fixed'}
      place={'bottom'}
      isOpen={isOpen}
      position={{ x: tooltipLeft, y: tooltipTop }}
      breakDown={breakDown}
      adsCount={countAdId}
      colorScale={xColorScale}
      thumbnailUrl={thumbnailUrl}
      includeThumbnail={shouldIncludeThumbnail}
      contentClassName={withCompare ? 'w-[350px]' : ''}
    >
      <div className={'flex items-center gap-x-2'}>
        <CalendarIcon className={'w-3 h-3 -ml-0.5 text-gray-500'} />
        <span>
          <span className={'text-gray-500 text-xs'}>{dateLabel}</span>
          {compareDateLabel ? (
            <>
              <span className={'text-gray-500 text-xs'}> vs. </span>
              <span className={'text-gray-500 text-xs'}>{compareDateLabel}</span>
            </>
          ) : null}
        </span>
      </div>
      <MetricsList
        className={classNames(
          '-mt-2 -mb-2 [&>*:first-child]:pt-2 [&>*:last-child]:pb-2',
          !collapsible ? 'gap-y-1' : 'gap-y-1'
        )}
        items={items as { key: Breakdown; value: any }[]}
        size={'sm'}
        currency={currency}
        modelFieldsMap={modelFieldsMap}
        focusedKey={focusedKey}
        collapsible={collapsible}
        colorScale={colorScale}
      />
    </ChartTooltip>
  );
});
