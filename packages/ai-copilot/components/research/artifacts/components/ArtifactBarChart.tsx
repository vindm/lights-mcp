import React, { Fragment, memo, useContext, useMemo } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ChatWithDataContext } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { YAxisLabel } from '#/packages/ai-copilot/components/research/artifacts/YAxisLabel';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { classNames } from '#/packages/ui';
import { MetricsList } from '#/src/components/metrics/MetricsList';
import { ChartSeriesSnippet } from '#/src/components/visualizations/Chart/ChartSeriesSnippet';
import { useColumnsColorScale } from '#/src/components/visualizations/Chart/scale/useColorScale';
import {
  buildDataAxisKey,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';

export const ArtifactBarChart = memo((props) => {
  const { data, columns, height = 400, modelFields } = props;

  const { currency = 'USD' } = useContext(ChatWithDataContext);

  const xKeys = useMemo(() => columns.filter((c) => c.axis === 'x').map((c) => c.key), [columns]);
  const yKeys = useMemo(() => columns.filter((c) => c.axis === 'y').map((c) => c.key), [columns]);

  const chartData = useMemo(() => {
    return data.map((item) => {
      return {
        ...item,
        breakdown: buildDataAxisKey(item, xKeys)
      };
    });
  }, [data, xKeys]);

  const columnColorsScale = useColumnsColorScale({
    columns: yKeys
  });

  return (
    <div className='w-full  pt-4 pb-2' style={{ height }}>
      <ResponsiveContainer>
        <BarChart barCategoryGap='10%' barGap={4} data={chartData} margin={{ top: 28 }}>
          <CartesianGrid strokeDasharray='4 8' stroke={'rgb(225, 228, 227)'} />
          <XAxis
            dataKey={'breakdown'}
            tickMargin={10}
            tick={{
              className: tickLabelClassName
              // style: { textAnchor: 'middle' }
            }}
            tickLine={{ className: tickLineClassName }}
            axisLine={{ className: tickLineClassName }}
          />
          {yKeys.map((yKey, index) => (
            <YAxis
              key={yKey}
              orientation={index ? 'right' : 'left'}
              dataKey={(obj) => Math.max(obj[yKey] || 0, obj[`${yKey}_prev`] || 0)}
              yAxisId={yKey}
              width={75}
              label={(props) => (
                <YAxisLabel
                  index={index}
                  title={modelFields.get(yKey)?.name}
                  color={columnColorsScale(yKey)}
                  viewBox={props.viewBox}
                />
              )}
              tickFormatter={(value) => {
                const field = modelFields?.get(yKey);

                if (field?.renderFormat) {
                  return formatValueFull(value, field.renderFormat);
                }

                return value;
              }}
              tick={{ className: tickLabelClassName }}
              tickLine={{ className: tickLineClassName }}
              axisLine={{ className: tickLineClassName }}
            />
          ))}
          <Tooltip
            content={(props) => {
              const items = getBarChartToolltipItems(props, yKeys);

              if (!items.length) {
                return;
              }

              return (
                <div
                  className={classNames(
                    'rounded !p-2 !z-[100] !text-[11px] !font-normal sm:max-w-lg',
                    '!bg-white !shadow-2xl !text-black',
                    'flex flex-col gap-y-2 w-[300px]',
                    Object.keys(items?.[0]).some((key) => key === 'compareValue')
                      ? 'w-[400px]'
                      : 'w-[300px]'
                  )}
                >
                  <ChartSeriesSnippet
                    label={props.label || props.payload?.[0]?.payload.breakdown}
                    className={classNames(
                      'bg-gray-100 border-b border-gray-100 -m-2 mb-0 rounded-t',
                      'py-3 px-3.5 gap-2.5'
                    )}
                  />
                  <MetricsList
                    className={'[&>*:first-child]:pt-2'}
                    items={items}
                    withPrevValue
                    currency={currency}
                    modelFieldsMap={modelFields}
                    colorScale={columnColorsScale}
                    size={'sm'}
                  />
                </div>
              );
            }}
          />
          {yKeys.map((yKey) => (
            <Fragment key={yKey}>
              <Bar
                isAnimationActive={false}
                dataKey={(obj) => obj[yKey]}
                yAxisId={yKey}
                className={`fill-${columnColorsScale(yKey)}`}
                radius={[20, 0, 0, 0]}
              />
              {typeof data[0][`${yKey}_prev`] !== 'undefined' ? (
                <Bar
                  isAnimationActive={false}
                  dataKey={(obj) => obj[`${yKey}_prev`]}
                  yAxisId={yKey}
                  className={`fill-${columnColorsScale(yKey)}`}
                  mask={'repeating-linear-gradient(-45deg,black 0 2px,transparent 3px 5px)'}
                  radius={[20, 0, 0, 0]}
                />
              ) : null}
            </Fragment>
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
});

const getBarChartToolltipItems = (props, yKeys) => {
  const data = props?.payload?.[0]?.payload;

  if (!data) return [];

  return yKeys
    .map((key) => {
      if (
        !key ||
        (key.endsWith('_prev') && typeof data[key.replace('_prev', '')] !== 'undefined')
      ) {
        return;
      }

      return {
        key,
        value: data[key],
        compareValue: data[`${key}_prev`]
      };
    })
    .filter(Boolean);
};
