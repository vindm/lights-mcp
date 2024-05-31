import { AnimatePresence, motion } from 'framer-motion';
import React, { useMemo } from 'react';
import { classNames } from '#/packages/ui';
import { MetricLabel, MetricsList } from '#/src/components/metrics/MetricsList';
import { useModelFields } from '#/src/hooks/useModelFields';
import { FieldRenderFormat } from '#/src/types/ModelField';
import { AdsAccount } from '#/src/types/Workspace';
import { formatValueShort } from '#/src/utils/format/formatValueShort';
import { ChartTooltip, ChartTooltipProps } from '../Chart/ChartTooltip';

export interface BarChartTooltipData extends Omit<ChartTooltipProps, 'children'> {
  barGroup: { bars: { key: string }[] };
}

const Summary = (props) => {
  const { bar, field, focusedKey, diffFromTotal, diffFromAverage } = props;

  return (
    <AnimatePresence>
      {bar.key === focusedKey ? (
        <motion.div
          className={'pl-6 space-y-1'}
          transition={{
            delay: 0.3
          }}
          initial={{ height: 0, opacity: 0 }}
          exit={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
        >
          <div
            className={classNames(
              'flex items-center gap-x-4 justify-between truncate transition-all text-xs text-gray-800'
            )}
          >
            <MetricLabel className={'grow whitespace-nowrap font-medium'} name={'Of overall'} />
            <span className={'ml-3 truncate font-semibold'}>
              {formatValueShort(diffFromTotal, FieldRenderFormat.PERCENTAGE)}
            </span>
          </div>

          <div
            className={classNames(
              'flex items-center gap-x-4 justify-between truncate transition-all text-xs text-gray-800'
            )}
          >
            <MetricLabel className={'grow whitespace-nowrap font-medium'} name={'From average'} />
            <span className={'ml-3 truncate font-semibold'}>
              <span
                className={
                  (field?.name.startsWith('cost') ? diffFromAverage < 0 : diffFromAverage > 0)
                    ? 'text-green-700'
                    : 'text-red-700'
                }
              >
                {diffFromAverage > 0 ? '+' : ''}
                {formatValueShort(diffFromAverage, FieldRenderFormat.PERCENTAGE)}
              </span>
            </span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export const BarChartTooltip: React.FC<{
  adsAccountId: AdsAccount['id'];
  isOpen: boolean;
  includeThumbnail?: boolean;
  colorScale: (key: string, index: number) => string;
  position: { x: number; y: number };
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
    includeThumbnail,
    focusedKey
  } = props;

  const { modelFieldsMap } = useModelFields(adsAccountId);

  const items = useMemo(
    () =>
      tooltipData?.barGroup?.barStacks
        ?.map((stack) => stack.bars)
        .flat()
        .map((bar) => ({
          ...bar,
          focusedContent: (
            <Summary
              bar={bar}
              field={modelFieldsMap?.get(bar.key)}
              focusedKey={focusedKey}
              diffFromTotal={tooltipData?.barGroup.summary.totals[bar.key]}
              diffFromAverage={tooltipData?.barGroup.summary.averages[bar.key]}
            />
          )
        })),
    [tooltipData?.barGroup, modelFieldsMap]
  );

  return (
    <ChartTooltip
      noArrow
      positionStrategy={'fixed'}
      // place={'bottom'}
      isOpen={isOpen}
      position={{ x: tooltipLeft, y: tooltipTop }}
      includeThumbnail={includeThumbnail}
      breakDown={tooltipData?.breakDown}
      adsCount={tooltipData?.adsCount}
      thumbnailUrl={tooltipData?.thumbnailUrl}
    >
      <MetricsList
        className={'-mt-1'}
        items={items}
        focusedKey={focusedKey}
        adsAccountId={adsAccountId}
        colorScale={colorScale}
      />
    </ChartTooltip>
  );
};
