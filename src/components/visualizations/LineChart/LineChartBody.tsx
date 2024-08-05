import { Line } from '@visx/shape';
import { motion } from 'framer-motion';
import React, { useCallback, useContext } from 'react';
import { classNames } from '#/packages/ui';
import { getFieldLabel } from '#/src/components/visualizations/BarChart/utils';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartLabel } from '#/src/components/visualizations/Chart/ChartLabel';
import { OffsetConfig } from '#/src/components/visualizations/Chart/types';
import { AreaSeries } from '#/src/components/visualizations/LineChart/series/AreaSeries';
import { LineSeries } from '#/src/components/visualizations/LineChart/series/LineSeries';
import { Datum, SeriesConfig, TooltipData } from '#/src/components/visualizations/LineChart/types';
import { ColorScale, normalizeKey } from '#/src/components/visualizations/utils';
import { useModelFields } from '#/src/hooks/useModelFields';

export const LineChartBody = React.memo(
  (
    props: Omit<React.ComponentProps<'svg'>, 'offset'> &
      SeriesConfig<number> & {
        id: string;
        xKey?: string;
        yKey?: string;
        seriesKey?: string | null;
        focusedKey?: string;
        colorScale: ColorScale;
        offset: OffsetConfig;
        width: number;
        height: number;
        stacked?: boolean;
        tooltipData?: TooltipData;
      }
  ) => {
    const {
      id,
      xKey,
      yKey,
      seriesKey,
      width,
      height,
      focusedKey,
      colorScale,
      stacked,
      tooltipData,
      series,
      ancestors,
      scales,
      offset,
      ...rest
    } = props;

    const finalFocusedKey = (seriesKey && tooltipData?.[seriesKey]) || focusedKey;

    const { adsAccountId, currency } = useContext(ChartContext);
    const { modelFieldsMap } = useModelFields(adsAccountId);

    const getPointLabel = useCallback(
      (datum: Datum) =>
        (datum && yKey && getFieldLabel(yKey, datum[yKey], modelFieldsMap, currency)) || '',
      [currency, modelFieldsMap, yKey]
    );

    const x = tooltipData ? scales.x(tooltipData as Datum) : 0;
    const y = tooltipData ? scales.y(tooltipData as Datum) : 0;

    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className={classNames(
          rest.className,
          'relative z-30',
          rest.onClick ? 'cursor-pointer' : ''
        )}
        {...rest}
      >
        {stacked ? (
          <AreaSeries
            id={id}
            series={series}
            ancestors={ancestors}
            scales={scales}
            focusedKey={finalFocusedKey}
            colorScale={colorScale}
          />
        ) : (
          <LineSeries
            id={id}
            series={series}
            ancestors={ancestors}
            scales={scales}
            focusedKey={finalFocusedKey}
            colorScale={colorScale}
          />
        )}

        {/* clone focused figure to show on top of the rest */}
        {focusedKey && !stacked ? <use xlinkHref={`#${id}-${focusedKey}`} /> : null}

        {tooltipData ? <Cursor x={x} y={y} width={width} height={height} offset={offset} /> : null}

        <Labels
          width={width}
          height={height}
          offset={offset}
          xKey={xKey}
          series={series}
          scales={scales}
          ancestors={ancestors}
          focusedXKey={xKey && tooltipData?.[xKey]}
          focusedYKey={focusedKey}
          getPointLabel={getPointLabel}
        />
      </svg>
    );
  }
);

const Cursor: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  offset: OffsetConfig;
}> = React.memo((props) => {
  const { x, y, width, height, offset } = props;

  return (
    <>
      <Line
        x1={x}
        x2={x}
        y1={offset.top}
        y2={height}
        className={'stroke-primary-5/50 pointer-events-none'}
        strokeDasharray={'4,4'}
      />
      <Line
        x1={offset.left}
        x2={width - offset.right}
        y1={y}
        y2={y}
        className={'stroke-primary-5/50 pointer-events-none'}
        strokeDasharray={'4,4'}
      />
    </>
  );
});

const Labels: React.FC<
  SeriesConfig<number> & {
    xKey?: string;
    focusedYKey?: string | null;
    focusedXKey?: string | null;
    width: number;
    height: number;
    offset: OffsetConfig;
    getPointLabel: (datum: Datum) => string | number;
  }
> = React.memo((props) => {
  const { series, scales, xKey, focusedYKey, focusedXKey, width, height, offset, getPointLabel } =
    props;

  return series.map((s) => {
    return s.map((datum, index) => {
      const x = scales.x(datum as Datum);
      const y = scales.y(datum as Datum);

      const xFocused = Boolean(xKey && focusedXKey === datum?.[xKey]);
      const yFocused = focusedYKey === s.key;

      const label = getPointLabel(datum);

      return (
        <React.Fragment key={`${normalizeKey(s.key)}-${normalizeKey(datum?.[xKey])}-group`}>
          <ChartLabel
            x={x}
            y={y - 6}
            width={0}
            yMin={-(offset?.top || 0)}
            xMax={width}
            yMax={height}
            opacity={yFocused ? 1 : 0}
            className={xFocused ? 'font-bold' : ''}
            delay={!yFocused || xFocused ? 0.3 : 0.6}
          >
            {label}
          </ChartLabel>
          <Circle x={x} y={y} xFocused={xFocused} yFocused={yFocused} />
        </React.Fragment>
      );
    });
  });
});

const Circle: React.FC<{
  x: number;
  y: number;
  xFocused?: boolean;
  yFocused?: boolean;
}> = React.memo((props) => {
  const { x, y, xFocused, yFocused } = props;

  return (
    <>
      <motion.circle
        cx={x}
        cy={y}
        fill={'white'}
        stroke={'black'}
        strokeWidth={1}
        initial={{ r: 0 }}
        animate={{ r: yFocused ? (xFocused ? 6 : 3) : 0 }}
        exit={{
          r: 0,
          transition: { delay: 0 }
        }}
        transition={{ delay: xFocused ? 0 : 0.3, duration: 0.3 }}
      />
      <motion.circle
        cx={x}
        cy={y}
        strokeWidth={1}
        className={`fill-primary-5 stroke-black/50`}
        initial={{ r: 0 }}
        animate={{
          r: yFocused ? (xFocused ? 3 : 0) : 0,
          strokeWidth: yFocused ? (xFocused ? 1 : 0) : 0
        }}
        exit={{
          r: 0,
          transition: { delay: 0 }
        }}
        transition={{ delay: xFocused ? 0 : 0.3, duration: 0.3 }}
      />
    </>
  );
});
