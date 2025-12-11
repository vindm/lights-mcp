import { format } from 'date-fns';
import React, { FC, Fragment, useContext, useMemo } from 'react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { ChatWithDataContext } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { YAxisLabel } from '#/packages/ai-copilot/components/research/artifacts/YAxisLabel';
import { TimeBucket } from '#/packages/model/types/AdBreakdownModel';
import { ModelField, ModelFieldsMap } from '#/packages/model-field';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { formatValueShort } from '#/packages/model-field/utils/format/formatValueShort';
import {
  useColumnsColorScale,
  useRowsColorScale
} from '#/src/components/visualizations/Chart/scale/useColorScale';
import { tickLabelClassName, tickLineClassName } from '#/src/components/visualizations/utils';
import { ArtifactLineChartLine } from './ArtifactLineChartLine';
import { ArtifactLineChartTooltip } from './ArtifactLineChartTooltip';

interface ArtifactLineChartProps {
  data: { [key: string]: string | number }[];
  columns: { key: string; label: string; type: string; axis: 'x' | 'y' | 'series' }[];
  timeBucket: TimeBucket;
  modelFields: ModelFieldsMap;
  xKey?: string;
  height?: number;
  width?: number;
}

export const ArtifactLineChart: FC<ArtifactLineChartProps> = ({
  data,
  columns,
  timeBucket,
  modelFields,
  xKey = 'dateStart',
  height = 400,
  width
}) => {
  const xKeys = useMemo(() => columns.filter((c) => c.axis === 'x').map((c) => c.key), [columns]);
  const yKeys = useMemo(() => columns.filter((c) => c.axis === 'y').map((c) => c.key), [columns]);
  const seriesKey = useMemo(
    () => columns.filter((c) => c.axis === 'series').map((c) => c.key)?.[0] || 'adName',
    [columns]
  );

  const { currency = 'USD' } = useContext(ChatWithDataContext);

  const xColorsScale = useRowsColorScale({
    rows: xKeys
  });
  const columnColorsScale = useColumnsColorScale({
    columns: yKeys
  });

  const series = useMemo(
    () =>
      data.reduce((series: (string | number)[], item) => {
        if (!series.includes(item[seriesKey])) {
          series.push(item[seriesKey]);
        }

        return series;
      }, []),
    [seriesKey, data]
  );

  const transformedData = useMemo(() => {
    const dataByDate = new Map<string | number, { [key: string]: string | number }>();

    data.forEach((item) => {
      const dateKey = item[xKey];
      if (!dataByDate.has(dateKey)) {
        dataByDate.set(dateKey, { [xKey]: dateKey });
      }

      const dateData = dataByDate.get(dateKey);
      if (!dateData) return;

      const seriesValue = item[seriesKey];

      yKeys.forEach((yKey) => {
        const key = seriesValue ? `${seriesValue}_${yKey}` : yKey;
        dateData[key] = item[yKey];

        if (typeof item[`${yKey}_prev`] !== 'undefined') {
          dateData[`${key}_prev`] = item[`${yKey}_prev`];
        }
      });
    });

    return Array.from(dataByDate.values());
  }, [data, xKey, seriesKey, yKeys]);

  return (
    <div className='w-full pt-4 pb-2' style={{ height }}>
      <ResponsiveContainer width={width}>
        <LineChart data={transformedData} margin={{ top: 32 }}>
          {series
            ? series.map((breakdownValue) =>
                yKeys.map((yKey) => (
                  <Fragment key={[breakdownValue, yKey].join('-')}>
                    <ArtifactLineChartLine
                      key={[breakdownValue, yKey, 'curr'].join('-')}
                      isAnimationActive={false}
                      dataKey={`${breakdownValue}_${yKey}`}
                      yAxisId={yKey}
                      color={columnColorsScale(yKey)}
                    />
                    {typeof data[0][`${yKey}_prev`] !== 'undefined' ? (
                      <Line
                        key={[breakdownValue, yKey, 'prev'].join('-')}
                        isAnimationActive={false}
                        strokeDasharray={'4,4'}
                        connectNulls
                        dataKey={`${breakdownValue}_${yKey}_prev`}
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
              dataKey={(obj) => {
                let max = 0;
                series.forEach((seriesValue) => {
                  const currentKey = `${seriesValue}_${yKey}`;
                  const prevKey = `${currentKey}_prev`;
                  max = Math.max(max, obj[currentKey] || 0, obj[prevKey] || 0);
                });
                return max;
              }}
              yAxisId={yKey}
              width={75}
              label={(props: {
                viewBox: { x: number; y: number; width: number; height: number };
              }) => {
                return (
                  <YAxisLabel
                    index={index}
                    title={modelFields.get(yKey)?.name}
                    format={modelFields.get(yKey)?.renderFormat}
                    currency={currency}
                    color={columnColorsScale(yKey)}
                    viewBox={props.viewBox}
                  />
                );
              }}
              tick={{ className: tickLabelClassName }}
              tickLine={{ className: tickLineClassName }}
              axisLine={{ className: tickLineClassName }}
              tickFormatter={(value) => formatFieldValueFull(modelFields?.get(yKey) || null, value)}
            />
          ))}

          <ArtifactLineChartTooltip
            xColorsScale={xColorsScale}
            series={series}
            xKey={xKey}
            yKeys={yKeys}
            modelFields={modelFields}
            columnColorsScale={columnColorsScale}
            seriesKey={seriesKey}
          />
          <CartesianGrid strokeDasharray='4 8' stroke={'rgb(225, 228, 227)'} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export const formatFieldValueFull = (field: ModelField | null, value: string): string => {
  if (field?.groupName === 'Superads scores') {
    return value;
  } else {
    return (
      field ? formatValueFull(value, { format: field.renderFormat, withUnit: false }) : value
    ) as string;
  }
};

export const formatFieldValueShort = (field: ModelField | null, value: string): string => {
  if (field?.groupName === 'Superads scores') {
    return value;
  } else {
    return (
      field ? formatValueShort(value, { format: field.renderFormat, withUnit: false }) : value
    ) as string;
  }
};
