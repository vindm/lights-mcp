import { CalendarIcon } from '@heroicons/react/24/outline';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useContext, useMemo } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { classNames, formatDateRange } from '#/packages/ui';
import { MetricsList } from '#/src/components/metrics/MetricsList';
import { BarGroup } from '#/src/components/visualizations/BarChart/series/types';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ColorScale } from '#/src/components/visualizations/utils';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ChartTooltip, SummaryItem, SummaryItemDiff } from '../Chart/ChartTooltip';

export const BarChartTooltip: React.FC<{
  data: AdBreakdownResult['result'];
  xKey: string;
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
}> = (props) => {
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
    xKey,
    focusedKey
  } = props;

  const { adsAccountIds, currency, dateRange, compareDateRange } = useContext(ChartContext);
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const { countAdId, thumbnailUrl } = data?.[barGroup?.index] || {};

  const breakDown = data[barGroup?.index]?.[xKey];
  const breakdownField = modelFieldsMap?.get(xKey);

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
            compareValue: prevValue,
            positive: !metric.key.startsWith('cost')
              ? metric.value > prevValue
              : metric.value < prevValue
          };
        })
        .filter(Boolean),
    [metrics]
  );

  const finalMetrics = metricsWithCompare;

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
      finalMetrics.map((item) => ({
        key: item.key,
        value: item.value,
        compareValue: item.compareValue,
        positive: item.positive,
        children: withCompare ? null : (
          <AnimatePresence>
            {!collapsible || item.key === focusedKey ? (
              <Summary
                key={item.key}
                bar={item}
                field={modelFieldsMap?.get(item.key)}
                collapsible={collapsible}
                diffFromCompare={
                  item?.compareValue === 0
                    ? 0
                    : item?.compareValue
                      ? (item?.value - item?.compareValue) / item?.compareValue
                      : null
                }
                diffFromTotal={summary.totals[item.key]}
                diffFromStack={stacked ? summary.totalsByGroup[item.key] : null}
                diffFromAverage={summary.averages[item.key]}
              />
            ) : null}
          </AnimatePresence>
        )
      })),
    [collapsible, focusedKey, summary, finalMetrics]
  );

  return (
    <ChartTooltip
      noArrow
      positionStrategy={'fixed'}
      place={'bottom'}
      isOpen={isOpen}
      position={{ x: tooltipLeft, y: tooltipTop }}
      breakDown={breakDown}
      breakdownField={breakdownField}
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
        items={items}
        size={'sm'}
        currency={currency}
        modelFieldsMap={modelFieldsMap}
        focusedKey={focusedKey}
        collapsible={collapsible}
        colorScale={colorScale}
      />
    </ChartTooltip>
  );
};

const Summary = React.memo((props) => {
  const {
    field,
    diffFromTotal,
    diffFromStack,
    diffFromAverage,
    diffFromCompare,
    className,
    collapsible = false
  } = props;

  return (
    <motion.div
      className={classNames('pl-4 mt-4 mb-1 space-y-1 overflow-hidden', className)}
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
      exit={collapsible ? { height: 0, opacity: 0, margin: 0 } : undefined}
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
          shouldBePositive={!field?.name.startsWith('cost')}
        />
      ) : null}
      {typeof diffFromAverage === 'number' ? (
        <SummaryItemDiff
          label={'From Average'}
          value={diffFromAverage}
          format={FieldRenderFormat.PERCENTAGE}
          shouldBePositive={!field?.name.startsWith('cost')}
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
});
