import { CalendarIcon } from '@heroicons/react/24/outline';
import { format } from 'date-fns';
import React, { FC, useContext } from 'react';
import { Tooltip } from 'recharts';
import { ChatWithDataContext } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { getToolltipItems } from '#/packages/ai-copilot/components/research/artifacts/utils';
import { ModelFieldsMap } from '#/packages/model-field';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { classNames } from '#/packages/ui';
import { MetricsList } from '#/src/components/metrics/MetricsList';
import { ChartSeriesSnippet } from '#/src/components/visualizations/Chart/ChartSeriesSnippet';

interface ArtifactLineChartTooltipProps {
  xColorsScale: any;
  series: (string | number)[];
  xKey: string;
  yKeys: string[];
  modelFields: ModelFieldsMap;
  columnColorsScale: any;
  seriesKey: string;
}

export const ArtifactLineChartTooltip: FC<ArtifactLineChartTooltipProps> = ({
  xColorsScale,
  series,
  xKey,
  yKeys,
  modelFields,
  columnColorsScale,
  seriesKey
}) => {
  const { currency = 'USD' } = useContext(ChatWithDataContext);

  return (
    <Tooltip
      content={(props) => {
        if (!props.payload?.length) {
          return;
        }

        const payload = props.payload[0]?.payload;

        if (!payload) {
          return;
        }

        if (series && series.length > 0) {
          return (
            <div
              className={classNames(
                'rounded !p-2 !z-[100] !text-[11px] !font-normal sm:max-w-lg',
                '!bg-white !shadow-2xl !text-black',
                'flex flex-col gap-y-2 w-[300px]'
              )}
            >
              <div className={'flex items-center gap-x-1.5 pt-1'}>
                <CalendarIcon className={'w-3 h-3 -ml-0.5 text-gray-500'} />
                <span className={'text-gray-500 text-xs'}>
                  {format(new Date(payload[xKey]), 'EEE MMM dd, yyyy')}
                </span>
              </div>

              <div className={'flex flex-col gap-y-3 pt-2'}>
                {series.map((seriesValue) => {
                  const seriesItems: Array<{ key: Breakdown; value: number | string }> = [];

                  yKeys.forEach((yKey) => {
                    const currentKey = `${seriesValue}_${yKey}`;
                    const prevKey = `${currentKey}_prev`;
                    const value = payload[currentKey];

                    if (value !== undefined && value !== null) {
                      seriesItems.push({
                        key: yKey as Breakdown,
                        value: value,
                        compareValue: payload[prevKey]
                      } as { key: Breakdown; value: number | string });
                    }
                  });

                  if (!seriesItems.length) {
                    return null;
                  }

                  return (
                    <div key={String(seriesValue)}>
                      {seriesValue && (
                        <ChartSeriesSnippet
                          label={String(seriesValue)}
                          className={classNames('bg-gray-100 -mx-2 px-3.5 py-2 gap-2.5 mb-2')}
                        />
                      )}
                      <MetricsList
                        items={seriesItems}
                        currency={currency}
                        modelFieldsMap={modelFields}
                        colorScale={columnColorsScale}
                        withPrevValue
                        size={'sm'}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          );
        }

        const items = getToolltipItems(props);

        if (!items.length) {
          return;
        }

        const seriesLabel = props.payload?.[0]?.payload[seriesKey];

        return (
          <div
            className={classNames(
              'rounded !p-2 !z-[100] !text-[11px] !font-normal sm:max-w-lg',
              '!bg-white !shadow-2xl !text-black',
              'flex flex-col gap-y-2 w-[300px]'
            )}
          >
            {seriesLabel && (
              <ChartSeriesSnippet
                label={seriesLabel}
                className={classNames(
                  'bg-gray-100 border-b border-gray-100 -m-2 mb-0 rounded-t',
                  'py-3 px-3.5 gap-2.5'
                )}
              />
            )}

            <div className={'pt-1'}>
              <div className={'flex items-center gap-x-1.5'}>
                <CalendarIcon className={'w-3 h-3 -ml-0.5 text-gray-500'} />
                <span className={'text-gray-500 text-xs'}>
                  {format(new Date(props.payload?.[0]?.payload[xKey]), 'EEE MMM dd, yyyy')}
                </span>
              </div>
            </div>

            <MetricsList
              className={'[&>*:first-child]:pt-2'}
              items={items}
              currency={currency}
              modelFieldsMap={modelFields}
              colorScale={xColorsScale}
              withPrevValue
              size={'sm'}
            />
          </div>
        );
      }}
    />
  );
};
