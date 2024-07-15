import React from 'react';
import { Tooltip, TooltipProps, classNames } from '#/packages/ui';
import { MetricLabel } from '#/src/components/metrics/MetricsList';
import { ChartSeriesSnippet } from '#/src/components/visualizations/Chart/ChartSeriesSnippet';
import { ColorScale } from '#/src/components/visualizations/utils';
import { ModelField } from '#/src/types/ModelField';
import { formatValueShort } from '#/src/utils/format/formatValueShort';

export type ChartTooltipProps = TooltipProps & {
  breakdownField?: ModelField;
  breakDown?: string;
  adsCount?: number;
  thumbnailUrl?: string;
  includeThumbnail?: boolean;
  children: React.ReactNode;
  colorScale: ColorScale;
  colorOpacity?: number;
};

export const ChartTooltip: React.FC<ChartTooltipProps> = (props) => {
  const {
    dataKey,
    isOpen,
    breakDown,
    breakdownField,
    thumbnailUrl,
    includeThumbnail,
    adsCount,
    children,
    colorScale,
    colorOpacity,
    ...rest
  } = props;

  return (
    <Tooltip
      isOpen={isOpen}
      place={'right'}
      variant={'light'}
      className={'pointer-events-none z-50 p-0'}
      {...rest}
    >
      {isOpen ? (
        <div className={'flex flex-col gap-y-2 w-[250px]'}>
          <ChartSeriesSnippet
            className={classNames(
              'bg-gray-100 border-b border-gray-100 -m-3 mb-0 rounded-t',
              includeThumbnail ? 'p-2' : 'py-3 px-3.5 gap-2.5'
            )}
            color={colorScale?.(breakDown)}
            colorOpacity={colorOpacity}
            label={breakDown}
            breakdownField={breakdownField}
            countAdId={adsCount}
            thumbnailUrl={thumbnailUrl}
            includeThumbnail={includeThumbnail}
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
        'flex items-center gap-x-4 justify-between truncate transition-all text-xs text-gray-700',
        props.className
      )}
    >
      <MetricLabel className={'grow whitespace-nowrap font-medium'} name={label} />
      <span className={'ml-3 truncate font-semibold'}>
        <span
          className={
            value === 0
              ? 'text-gray-600'
              : (shouldBePositive ? value > 0 : value < 0)
                ? 'text-green-600'
                : 'text-red-600'
          }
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
      <span className={'ml-3 truncate font-semibold text-gray-600'}>
        {formatValueShort(value, format)}
      </span>
    </div>
  );
};
