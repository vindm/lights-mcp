import React from 'react';
import { Tooltip, TooltipProps, classNames } from '#/packages/ui';
import { MetricLabel } from '#/src/components/metrics/MetricsList';
import { ChartSeriesSnippet } from '#/src/components/visualizations/Chart/ChartSeriesSnippet';
import { ColorScale } from '#/src/components/visualizations/utils';
import { Breakdown } from '#/src/types/Breakdown';
import { formatValueShort } from '#/src/utils/format/formatValueShort';

export type ChartTooltipProps = TooltipProps & {
  breakDown: Breakdown;
  adsCount?: number;
  thumbnailUrl?: string;
  includeThumbnail?: boolean;
  children: React.ReactNode;
  colorScale: ColorScale;
};

export const ChartTooltip: React.FC<ChartTooltipProps> = (props) => {
  const { isOpen, breakDown, thumbnailUrl, adsCount, children, colorScale } = props;

  return (
    <Tooltip place={'right'} variant={'light'} className={'pointer-events-none z-50'} {...props}>
      {isOpen ? (
        <div className={'flex flex-col gap-y-2 min-w-[180px] max-w-[280px]'}>
          <ChartSeriesSnippet
            className={'border-b border-gray-100 pb-3'}
            color={colorScale?.(breakDown)}
            label={breakDown}
            countAdId={adsCount}
            thumbnailUrl={thumbnailUrl}
            includeThumbnail
          />
          {children}
        </div>
      ) : null}
    </Tooltip>
  );
};

export const SummaryItemDiff = (props) => {
  const { label, value, format, shouldBePositive } = props;

  return (
    <div
      className={classNames(
        'flex items-center gap-x-4 justify-between truncate transition-all text-xs text-gray-700'
      )}
    >
      <MetricLabel className={'grow whitespace-nowrap font-medium'} name={label} />
      <span className={'ml-3 truncate font-semibold text-gray-700'}>
        <span
          className={(shouldBePositive ? value > 0 : value < 0) ? 'text-green-600' : 'text-red-400'}
        >
          {value > 0 ? '+' : ''}
          {formatValueShort(value, format)}
        </span>
      </span>
    </div>
  );
};

export const SummaryItem = (props) => {
  const { label, value, format } = props;

  return (
    <div
      className={classNames(
        'flex items-center gap-x-4 justify-between truncate transition-all text-xs text-gray-700'
      )}
    >
      <MetricLabel className={'grow whitespace-nowrap font-medium'} name={label} />
      <span className={'ml-3 truncate font-semibold'}>{formatValueShort(value, format)}</span>
    </div>
  );
};
