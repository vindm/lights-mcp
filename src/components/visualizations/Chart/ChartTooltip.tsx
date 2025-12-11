import React, { memo } from 'react';
import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { formatValueShort } from '#/packages/model-field/utils/format/formatValueShort';
import { Tooltip, TooltipProps, classNames } from '#/packages/ui';
import { ChangeLabel } from '#/src/components/metrics/ChangeLabel';
import { MetricLabel } from '#/src/components/metrics/MetricLabel';
import { ChartSeriesSnippet } from '#/src/components/visualizations/Chart/ChartSeriesSnippet';
import { ColorScale } from '#/src/components/visualizations/utils';

export type ChartTooltipProps = TooltipProps & {
  breakDown?: string;
  adsCount?: number;
  thumbnailUrl?: string;
  includeThumbnail?: boolean;
  children: React.ReactNode;
  colorScale: ColorScale;
  colorOpacity?: number;
  contentClassName?: string;
  label?: string;
};

export const ChartTooltip: React.FC<ChartTooltipProps> = memo((props) => {
  const {
    isOpen,
    breakDown,
    thumbnailUrl,
    includeThumbnail,
    adsCount,
    children,
    colorScale,
    colorOpacity,
    label = breakDown,
    contentClassName,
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
      {isOpen && breakDown ? (
        <div className={classNames('flex flex-col gap-y-2 w-[300px]', contentClassName)}>
          <ChartSeriesSnippet
            className={classNames(
              'bg-gray-100 border-b border-gray-100 -m-3 mb-0 rounded-t',
              includeThumbnail ? 'p-2' : 'py-3 px-3.5 gap-2.5'
            )}
            color={colorScale?.(breakDown)}
            colorOpacity={colorOpacity}
            label={label || ''}
            breakdown={breakDown}
            countAdId={adsCount}
            thumbnailUrl={thumbnailUrl}
            includeThumbnail={includeThumbnail}
          />
          {children}
        </div>
      ) : null}
    </Tooltip>
  );
});

export const SummaryItemDiff: React.FC<{
  label: string;
  value: number;
  format: FieldRenderFormat;
  shouldBePositive: boolean;
  className?: string;
}> = memo(({ label, value, format, shouldBePositive, className }) => {
  return (
    <div
      className={classNames(
        'flex items-center gap-x-4 justify-between truncate transition-all text-xs text-gray-600',
        className
      )}
    >
      <MetricLabel className={'grow whitespace-nowrap font-medium'} name={label} />
      <ChangeLabel
        diff={value}
        format={format}
        className={'ml-3 truncate font-medium'}
        shouldBePositive={shouldBePositive}
      />
    </div>
  );
});

export const SummaryItem: React.FC<{
  label: string;
  value: number;
  format: FieldRenderFormat;
}> = memo(({ label, value, format }) => {
  return (
    <div
      className={
        'flex items-center gap-x-4 justify-between truncate transition-all text-xs text-gray-600'
      }
    >
      <MetricLabel className={'grow whitespace-nowrap font-medium'} name={label} />
      <span className={'ml-3 truncate font-medium'}>
        {value === 0 ? 0 : formatValueShort(value, { format })}
      </span>
    </div>
  );
});
