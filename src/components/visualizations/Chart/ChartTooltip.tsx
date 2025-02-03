import React from 'react';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { formatValueShort } from '#/packages/model-field/utils/format/formatValueShort';
import { Tooltip, TooltipProps, classNames } from '#/packages/ui';
import { ChangeLabel, MetricLabel } from '#/src/components/metrics/MetricsList';
import { ChartSeriesSnippet } from '#/src/components/visualizations/Chart/ChartSeriesSnippet';
import { ColorScale } from '#/src/components/visualizations/utils';

export type ChartTooltipProps = TooltipProps & {
  breakdownField?: ModelField;
  breakDown?: string;
  adsCount?: number;
  thumbnailUrl?: string;
  includeThumbnail?: boolean;
  children: React.ReactNode;
  colorScale: ColorScale;
  colorOpacity?: number;
  contentClassName?: string;
};

export const ChartTooltip: React.FC<ChartTooltipProps> = (props) => {
  const {
    isOpen,
    breakDown,
    breakdownField,
    thumbnailUrl,
    includeThumbnail,
    adsCount,
    children,
    colorScale,
    colorOpacity,
    data,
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
      {isOpen ? (
        <div className={classNames('flex flex-col gap-y-2 w-[300px]', contentClassName)}>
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
        'flex items-center gap-x-4 justify-between truncate transition-all text-xs text-gray-600',
        props.className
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
};

export const SummaryItem = (props) => {
  const { label, value, format } = props;

  return (
    <div
      className={
        'flex items-center gap-x-4 justify-between truncate transition-all text-xs text-gray-600'
      }
    >
      <MetricLabel className={'grow whitespace-nowrap font-medium'} name={label} />
      <span className={'ml-3 truncate font-medium'}>
        {value === 0 ? 0 : formatValueShort(value, format)}
      </span>
    </div>
  );
};
