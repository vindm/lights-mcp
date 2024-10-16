import { AnimatePresence, motion } from 'framer-motion';
import React, { useContext, useMemo } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { classNames } from '#/packages/ui';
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

  const { adsAccountIds, currency } = useContext(ChartContext);
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const { countAdId, thumbnailUrl } = data?.[barGroup?.index] || {};

  const breakDown = data[barGroup?.index]?.[xKey];
  const breakdownField = modelFieldsMap?.get(xKey);

  const metrics = useMemo(
    () => barGroup?.barStacks?.map((stack) => stack.bars).flat() || [],
    [barGroup?.barStacks]
  );
  const summary = barGroup.summary;
  const collapsible = metrics.length >= 3;

  const items = useMemo(
    () =>
      metrics.map((item) => ({
        key: item.key,
        value: item.value,
        children: (
          <AnimatePresence>
            {!collapsible || item.key === focusedKey ? (
              <Summary
                bar={item}
                field={modelFieldsMap?.get(item.key)}
                collapsible={collapsible}
                diffFromTotal={summary.totals[item.key]}
                diffFromStack={stacked ? summary.totalsByGroup[item.key] : null}
                diffFromAverage={summary.averages[item.key]}
              />
            ) : null}
          </AnimatePresence>
        )
      })),
    [collapsible, focusedKey, modelFieldsMap, summary]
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
    >
      <MetricsList
        className={classNames(
          '-mt-2 -mb-2 [&>*:first-child]:pt-2 [&>*:last-child]:pb-2',
          !collapsible ? 'gap-y-2.5' : 'gap-y-1'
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
    className,
    collapsible = false
  } = props;

  return (
    <motion.div
      className={classNames('pl-4 my-1 space-y-1 overflow-hidden', className)}
      transition={{
        delay: 0.5,
        duration: 0.3
      }}
      initial={{
        height: collapsible ? 0 : 'auto',
        opacity: collapsible ? 0 : 1,
        margin: 0
      }}
      exit={collapsible ? { height: 0, opacity: 0, margin: 0 } : undefined}
      animate={{
        height: collapsible ? 'auto' : undefined,
        opacity: 1,
        marginTop: '4px',
        marginBottom: '4px'
      }}
    >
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
