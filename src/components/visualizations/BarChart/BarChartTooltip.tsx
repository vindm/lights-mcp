import { AnimatePresence, motion } from 'framer-motion';
import React, { useContext, useMemo } from 'react';
import { classNames } from '#/packages/ui';
import { MetricsList } from '#/src/components/metrics/MetricsList';
import { BarGroup } from '#/src/components/visualizations/BarChart/series/types';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ColorScale } from '#/src/components/visualizations/utils';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { FieldRenderFormat } from '#/src/types/ModelField';
import { ChartTooltip, SummaryItem, SummaryItemDiff } from '../Chart/ChartTooltip';

export const BarChartTooltip: React.FC<{
  data: AdBreakdownResult['result'];
  xKey: string;
  isOpen: boolean;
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

  const { adsAccount } = useContext(ChartContext);
  const { modelFieldsMap } = useModelFields(adsAccount?.id);

  const { countAdId, thumbnailUrl } = data?.[barGroup?.index] || {};

  const breakDown = data[barGroup?.index]?.[xKey];
  const breakdownField = modelFieldsMap?.get(xKey);

  const defFocusedKey = focusedKey;

  const items = useMemo(
    () =>
      barGroup?.barStacks
        ?.map((stack) => stack.bars)
        .flat()
        .map((bar, i, arr) => ({
          key: bar.key,
          value: bar.value,
          children: (
            <AnimatePresence>
              {arr.length < 3 || defFocusedKey === bar.key ? (
                <Summary
                  key={`${bar.key}-summary`}
                  bar={bar}
                  collapsible={arr.length >= 3}
                  field={modelFieldsMap?.get(bar.key)}
                  focusedKey={defFocusedKey}
                  diffFromTotal={barGroup.summary.totals[bar.key]}
                  diffFromAverage={barGroup.summary.averages[bar.key]}
                />
              ) : null}
            </AnimatePresence>
          )
        })),
    [barGroup, modelFieldsMap, defFocusedKey]
  );

  return (
    <ChartTooltip
      noArrow
      positionStrategy={'fixed'}
      place={'bottom'}
      isOpen={isOpen}
      position={{ x: tooltipLeft, y: tooltipTop }}
      includeThumbnail={shouldIncludeThumbnail}
      breakDown={breakDown}
      breakdownField={breakdownField}
      adsCount={countAdId}
      thumbnailUrl={thumbnailUrl}
      colorScale={xColorScale}
    >
      <MetricsList
        key={barGroup.xKey}
        className={classNames('-mt-2 -mb-3', '[&>*:first-child]:pt-2 [&>*:last-child]:pb-2')}
        items={items}
        size={'xs'}
        focusedKey={defFocusedKey}
        adsAccount={adsAccount}
        colorScale={colorScale}
      />
    </ChartTooltip>
  );
};

const Summary = (props) => {
  const {
    field,
    diffFromTotal,
    diffFromAverage,
    focusedKey,
    className,
    collapsible = false
  } = props;
  const focused = focusedKey === field.propertyName;

  return (
    <motion.div
      className={classNames('pl-4 space-y-1', className)}
      transition={{
        delay: 0.5,
        duration: 0.3
      }}
      initial={{
        height: collapsible ? 0 : 'auto',
        opacity: collapsible ? 0 : 'auto',
        marginTop: collapsible ? 0 : '4px'
      }}
      exit={collapsible ? { height: 0, opacity: 0, marginTop: 0 } : undefined}
      animate={{
        height: collapsible ? 'auto' : undefined,
        opacity: !focusedKey || focused ? 1 : 0.7,
        marginTop: '4px'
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
    </motion.div>
  );
};
