import { format } from 'date-fns';
import React, { useContext } from 'react';
import { classNames } from '#/packages/ui';
import { MetricLabel } from '#/src/components/metrics/MetricsList';
import { ChartTooltip } from '#/src/components/visualizations/Chart/ChartTooltip';
import { LineChartContext } from '#/src/components/visualizations/LineChart/LineChartContext';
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
    prevData,
    xKey,
    yKey,
    label,
    timeBucket
  } = props;

  const { adsAccount, includeThumbnail } = useContext(LineChartContext);
  const { modelFieldsMap } = useModelFields(adsAccount?.id);
  const currency = adsAccount?.currency || 'USD';

  const yField = modelFieldsMap?.get(yKey);

  const diffFromPrevTime =
    tooltipData?.[yKey] && prevData?.[yKey]
      ? (tooltipData?.[yKey] - prevData?.[yKey]) / prevData?.[yKey]
      : 0;

  return (
    <ChartTooltip
      isOpen={tooltipOpen}
      place={'bottom'}
      positionStrategy={'fixed'}
      position={{
        x: (tooltipLeft || 0) + 4,
        y: (tooltipTop || 0) + 10
      }}
      breakDown={tooltipData?.key}
      adsCount={tooltipData?.countAdId}
      thumbnailUrl={tooltipData?.thumbnailUrl}
      includeThumbnail={includeThumbnail}
    >
      <div className={'flex items-center gap-x-1'}>
        <div className={'grow'}>Date</div>
        <div>{tooltipData?.[xKey] && format(tooltipData?.[xKey], 'MMM d')}</div>
      </div>
      <div className={'flex items-center gap-x-1'}>
        <div className={'grow'}>{label}</div>
        <div>
          {tooltipData &&
            modelFieldsMap &&
            getFieldLabel(yKey, tooltipData?.[yKey], modelFieldsMap, currency)}
        </div>
      </div>
      {prevData && diffFromPrevTime ? (
        <div
          className={classNames(
            'flex items-center gap-x-4 justify-between truncate transition-all text-xs text-gray-800'
          )}
        >
          <MetricLabel
            className={'grow whitespace-nowrap font-medium'}
            name={`From previous ${timeBucket === TimeBucket.DAILY ? 'day' : timeBucket === TimeBucket.WEEKLY ? 'week' : 'month'}`}
          />
          <span className={'ml-3 truncate font-semibold'}>
            <span
              className={
                (yField?.name.startsWith('cost') ? diffFromPrevTime < 0 : diffFromPrevTime > 0)
                  ? 'text-green-700'
                  : 'text-red-700'
              }
            >
              {diffFromPrevTime > 0 ? '+' : ''}
              {formatValueShort(
                (tooltipData?.[yKey] - prevData?.[yKey]) / prevData?.[yKey],
                FieldRenderFormat.PERCENTAGE
              )}
            </span>
          </span>
        </div>
      ) : null}
    </ChartTooltip>
  );
};
