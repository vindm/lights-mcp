import { CalendarIcon } from '@heroicons/react/24/outline';
import { format } from 'date-fns';
import React, { Fragment, useContext, useMemo } from 'react';
import {
  Line as BaseLine,
  CartesianGrid,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { ChatWithDataContext } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { useEnhancedModelFields } from '#/packages/ai-copilot/components/research/artifacts/useEnhancedModelFields';
import { useNormalizedDataAndColumns } from '#/packages/ai-copilot/components/research/artifacts/useNormalizedColumns';
import { getToolltipItems } from '#/packages/ai-copilot/components/research/artifacts/utils';
import { YAxisLabel } from '#/packages/ai-copilot/components/research/artifacts/YAxisLabel';
import { TimeBucket } from '#/packages/model/types/AdBreakdownModel';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { classNames } from '#/packages/ui';
import { MetricsList } from '#/src/components/metrics/MetricsList';
import { ChartSeriesSnippet } from '#/src/components/visualizations/Chart/ChartSeriesSnippet';
import {
  useColumnsColorScale,
  useRowsColorScale
} from '#/src/components/visualizations/Chart/scale/useColorScale';
import { tickLabelClassName, tickLineClassName } from '#/src/components/visualizations/utils';

export const ArtifactLineChart = ({
  data: initialData,
  columns: initialColumns,
  timeBucket,
  xKey = 'dateStart',
  height = 400
}) => {
  const { currency = 'USD' } = useContext(ChatWithDataContext);

  const { data, columns } = useNormalizedDataAndColumns({
    columns: initialColumns,
    data: initialData
  });
  const enhancedModelFields = useEnhancedModelFields({ columns });

  const xKeys = useMemo(() => columns.filter((c) => c.axis === 'x').map((c) => c.key), [columns]);
  const yKeys = useMemo(() => columns.filter((c) => c.axis === 'y').map((c) => c.key), [columns]);
  const seriesKey = useMemo(
    () => columns.filter((c) => c.axis === 'series').map((c) => c.key)?.[0] || 'adName',
    [columns]
  );

  const xColorsScale = useRowsColorScale({
    rows: xKeys
  });
  const columnColorsScale = useColumnsColorScale({
    columns: yKeys
  });

  const series = useMemo(
    () =>
      data.reduce((series, item) => {
        if (!series.includes(item[seriesKey])) {
          series.push(item[seriesKey]);
        }

        return series;
      }, []),
    [seriesKey, data]
  );

  // const allKeys = Object.keys(data[0]);
  // const [activeKeys, setActiveKeys] = useState(allKeys);
  // const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e) => {
  //   const key: string = e.dataKey;
  //   setActiveKeys((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  // };

  return (
    <div className='w-full pt-4 pb-2' style={{ height }}>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 32 }}>
          {series
            ? series.map((breakdownValue) =>
                yKeys.map((yKey) => (
                  <Fragment key={[breakdownValue, yKey].join('-')}>
                    <Line
                      key={[breakdownValue, yKey, 'curr'].join('-')}
                      isAnimationActive={false}
                      dataKey={(obj) => {
                        return obj[seriesKey] === breakdownValue ? obj[yKey] : undefined;
                      }}
                      yAxisId={yKey}
                      xAxisId={breakdownValue}
                      color={columnColorsScale(yKey)}
                    />
                    {typeof data[0][`${yKey}_prev`] !== 'undefined' ? (
                      <Line
                        key={[breakdownValue, yKey, 'prev'].join('-')}
                        isAnimationActive={false}
                        strokeDasharray={'4,4'}
                        dataKey={(obj) =>
                          obj[seriesKey] === breakdownValue ? obj[`${yKey}_prev`] : undefined
                        }
                        yAxisId={yKey}
                        color={columnColorsScale(yKey)}
                      />
                    ) : null}
                  </Fragment>
                ))
              )
            : yKeys.map((yKey) => (
                <Line key={yKey} dataKey={yKey} yAxisId={yKey} color={columnColorsScale(yKey)} />
              ))}

          <XAxis
            dataKey={xKey}
            // ticks={xTicks}
            tickMargin={10}
            tickFormatter={(v) => {
              try {
                return format(
                  new Date(v),
                  timeBucket === TimeBucket.DAILY ? 'EEE, MMM d' : 'MMM d'
                );
              } catch (e) {
                return v;
              }
            }}
            tick={{ className: tickLabelClassName }}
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
                  title={enhancedModelFields.get(yKey)?.name}
                  color={columnColorsScale(yKey)}
                  viewBox={props.viewBox}
                />
              )}
              tick={{ className: tickLabelClassName }}
              tickLine={{ className: tickLineClassName }}
              axisLine={{ className: tickLineClassName }}
              tickFormatter={(value) => {
                const field = enhancedModelFields?.get(yKey);

                return field ? formatValueFull(value, field.renderFormat) : value;
              }}
            />
          ))}

          <Tooltip
            content={(props) => {
              const items = getToolltipItems(props);

              if (!items.length) {
                return;
              }

              return (
                <div
                  className={classNames(
                    'rounded !p-2 !z-[100] !text-[11px] !font-normal sm:max-w-lg',
                    '!bg-white !shadow-2xl !text-black',
                    'flex flex-col gap-y-2 w-[300px]'
                  )}
                >
                  <ChartSeriesSnippet
                    label={props.payload?.[0]?.payload[seriesKey]}
                    className={classNames(
                      'bg-gray-100 border-b border-gray-100 -m-2 mb-0 rounded-t',
                      'py-3 px-3.5 gap-2.5'
                    )}
                  />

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
                    modelFieldsMap={enhancedModelFields}
                    colorScale={xColorsScale}
                    size={'sm'}
                  />
                </div>
              );
            }}
          />
          <CartesianGrid strokeDasharray='4 8' stroke={'rgb(225, 228, 227)'} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export const Line = ({ color, ...props }) => (
  <BaseLine
    type='monotone'
    className={`[&>*]:stroke-inherit stroke-${color}`}
    strokeWidth={2}
    connectNulls
    dot={{
      r: 1,
      strokeWidth: 1,
      stroke: 'inherit',
      className: `fill-${color}`
    }}
    activeDot={{
      r: 4,
      strokeWidth: 1,
      stroke: 'inherit',
      className: `stroke-black fill-${color}`
    }}
    {...props}
  />
);
