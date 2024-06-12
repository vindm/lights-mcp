import { AnimatePresence, motion } from 'framer-motion';
import React, { useMemo } from 'react';
import { classNames } from '#/packages/ui';
import { MetricsList, MetricsListItem } from '#/src/components/metrics/MetricsList';
import { ColorScale } from '#/src/components/visualizations/utils';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AdsAccount } from '#/src/types/AdsAccount';
import { FieldRenderFormat } from '#/src/types/ModelField';
import {
  ChartTooltip,
  ChartTooltipProps,
  SummaryItem,
  SummaryItemDiff
} from '../Chart/ChartTooltip';

export interface BarChartTooltipData extends Omit<ChartTooltipProps, 'children'> {
  barGroup: { bars: { key: string }[] };
}

const Summary = (props) => {
  const { field, diffFromTotal, diffFromAverage, collapsible } = props;

  return (
    <motion.div
      className={'pl-6 space-y-1'}
      transition={{
        delay: 0.05,
        duration: 0.3
      }}
      initial={{ height: 0, opacity: 0, marginTop: 0 }}
      exit={{ height: 0, opacity: 0, marginTop: 0 }}
      animate={{ height: 'auto', opacity: 1, marginTop: '4px' }}
    >
      {diffFromAverage ? (
        <SummaryItemDiff
          label={'From Average'}
          value={diffFromAverage}
          format={FieldRenderFormat.PERCENTAGE}
          shouldBePositive={!field?.name.startsWith('cost')}
        />
      ) : null}
      {diffFromTotal ? (
        <SummaryItem
          label={'Of Total'}
          value={diffFromTotal}
          format={FieldRenderFormat.PERCENTAGE}
        />
      ) : null}
    </motion.div>
  );
};

export const BarChartTooltip: React.FC<{
  adsAccountId?: AdsAccount['id'];
  isOpen: boolean;
  includeThumbnail?: boolean;
  shouldIncludeThumbnail?: boolean;
  colorScale: ColorScale;
  xColorScale: ColorScale;
  tooltipLeft: number;
  tooltipTop: number;
  tooltipData?: BarChartTooltipData;
  focusedKey?: any;
}> = (props) => {
  const {
    isOpen,
    tooltipLeft,
    tooltipTop,
    tooltipData,
    adsAccountId,
    colorScale,
    xColorScale,
    includeThumbnail,
    shouldIncludeThumbnail,
    focusedKey
  } = props;

  const { modelFieldsMap } = useModelFields(adsAccountId);

  const items = useMemo(
    () =>
      tooltipData?.barGroup?.barStacks
        ?.map((stack) => stack.bars)
        .flat()
        .map((bar, i, arr) => ({
          ...bar,
          children: (
            <AnimatePresence>
              {arr.length < 3 || focusedKey === bar.key ? (
                <Summary
                  key={`${bar.key}-summary`}
                  bar={bar}
                  field={modelFieldsMap?.get(bar.key)}
                  focusedKey={focusedKey}
                  diffFromTotal={tooltipData?.barGroup.summary.totals[bar.key]}
                  diffFromAverage={tooltipData?.barGroup.summary.averages[bar.key]}
                />
              ) : null}
            </AnimatePresence>
          )
        })),
    [tooltipData?.barGroup, modelFieldsMap, focusedKey]
  );

  return (
    <ChartTooltip
      noArrow
      positionStrategy={'fixed'}
      place={'bottom'}
      isOpen={isOpen}
      position={{ x: tooltipLeft, y: tooltipTop }}
      includeThumbnail={includeThumbnail}
      shouldIncludeThumbnail={shouldIncludeThumbnail}
      breakDown={tooltipData?.breakDown}
      adsCount={tooltipData?.adsCount}
      thumbnailUrl={tooltipData?.thumbnailUrl}
      colorScale={xColorScale}
    >
      <MetricsList
        className={classNames('-mt-2 -mb-3', '[&>*:first-child]:pt-2 [&>*:last-child]:pb-2')}
        items={items}
        focusedKey={focusedKey}
        adsAccountId={adsAccountId}
        colorScale={colorScale}
      />
    </ChartTooltip>
  );
};
