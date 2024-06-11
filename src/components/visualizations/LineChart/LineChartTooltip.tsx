import { format } from 'date-fns';
import React from 'react';
import { classNames, formatDateRange } from '#/packages/ui';
import { MetricLabel } from '#/src/components/metrics/MetricsList';
import { ChartTooltip } from '#/src/components/visualizations/Chart/ChartTooltip';
import { getFieldLabel } from '#/src/components/visualizations/LineChart/uitls';
import { useModelFields } from '#/src/hooks/useModelFields';
import { TimeBucket } from '#/src/types/AdBreakdownModel';
import { FieldRenderFormat } from '#/src/types/ModelField';
import { formatValueShort } from '#/src/utils/format/formatValueShort';

export const LineChartTooltip = (props) => {
  const {
    tooltipOpen,
    tooltipData,
    tooltipLeft,
    tooltipTop,
    xKey,
    yKey,
    label,
    series,
    timeBucket,
    colorScale,
    adsAccount,
    includeThumbnail
  } = props;

  const { modelFieldsMap } = useModelFields(adsAccount?.id);
  const currency = adsAccount?.currency || 'USD';

  const yField = modelFieldsMap?.get(yKey);

  const { fromDayTotal, fromAdTotal, dayChange } = tooltipData?.summary || {};

  const prevData = series.find((s) => s.key === tooltipData?.key)?.[tooltipData?.index - 1];

  const dateLabel =
    tooltipData?.[xKey] &&
    (timeBucket !== TimeBucket.DAILY && prevData?.[xKey] && prevData?.[xKey] !== tooltipData?.[xKey]
      ? formatDateRange(new Date(prevData?.[xKey]), new Date(tooltipData?.[xKey]), {
          month: 'long',
          day: 'numeric'
        })
      : format(tooltipData?.[xKey], 'EEE MMM dd, yyyy'));

  console.log(tooltipData?.thumbnailUrl);

  return (
    <ChartTooltip
      isOpen={tooltipOpen}
      place={'bottom'}
      positionStrategy={'fixed'}
      position={{
        x: tooltipLeft || 0,
        y: (tooltipTop || 0) + 10
      }}
      breakDown={tooltipData?.key}
      adsCount={tooltipData?.countAdId}
      thumbnailUrl={tooltipData?.thumbnailUrl}
      includeThumbnail={includeThumbnail}
      colorScale={colorScale}
    >
      <div className={'space-y-2'}>
        <div className={'flex items-center gap-x-1'}>
          <span className={'text-gray-500 text-sm'}>{dateLabel}</span>
        </div>

        <div className={'space-y-1'}>
          <div className={'flex items-center gap-x-1'}>
            <div className={'grow'}>{label}</div>
            <div>
              {tooltipData &&
                modelFieldsMap &&
                getFieldLabel(yKey, tooltipData?.[yKey], modelFieldsMap, currency)}
            </div>
          </div>

          {dayChange ? (
            <div
              className={classNames(
                'flex items-center gap-x-4 justify-between truncate transition-all text-xs text-gray-700'
              )}
            >
              <MetricLabel
                className={'grow whitespace-nowrap font-medium'}
                name={`${timeBucket === TimeBucket.DAILY ? 'Day' : timeBucket === TimeBucket.WEEKLY ? 'Week' : 'Month'} Change`}
              />
              <span className={'ml-3 truncate font-semibold text-gray-700'}>
                <span
                  className={
                    (yField?.name.startsWith('cost') ? dayChange < 0 : dayChange > 0)
                      ? 'text-green-600'
                      : 'text-red-400'
                  }
                >
                  {dayChange > 0 ? '+' : ''}
                  {formatValueShort(dayChange, FieldRenderFormat.PERCENTAGE)}
                </span>
              </span>
            </div>
          ) : null}

          {fromDayTotal ? (
            <div
              className={classNames(
                'flex items-center gap-x-4 justify-between truncate transition-all text-xs text-gray-700'
              )}
            >
              <MetricLabel
                className={'grow whitespace-nowrap font-medium'}
                name={'Of Daily Total'}
              />
              <span className={'ml-3 truncate font-semibold'}>
                {formatValueShort(fromDayTotal, FieldRenderFormat.PERCENTAGE)}
              </span>
            </div>
          ) : null}

          {fromAdTotal ? (
            <div
              className={classNames(
                'flex items-center gap-x-4 justify-between truncate transition-all text-xs text-gray-700'
              )}
            >
              <MetricLabel
                className={'grow whitespace-nowrap font-medium'}
                name={"Of Group's Total"}
              />
              <span className={'ml-3 truncate font-semibold'}>
                {formatValueShort(fromAdTotal, FieldRenderFormat.PERCENTAGE)}
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </ChartTooltip>
  );
};
