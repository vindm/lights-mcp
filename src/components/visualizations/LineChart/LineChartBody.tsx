import { Line } from '@visx/shape';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useCallback, useContext } from 'react';
import { classNames } from '#/packages/ui';
import { TEXT_SIZE } from '#/src/components/visualizations/BarChart/useBottomBarLayout';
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
        xBandwidth: number;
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
      xBandwidth,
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
        {focusedKey ? (
          <use
            data-group-id={focusedKey}
            pointerEvents={'none'}
            xlinkHref={`#${id}-${normalizeKey(focusedKey)}`}
          />
        ) : null}

        {tooltipData ? <Cursor x={x} y={y} width={width} height={height} offset={offset} /> : null}

        <Labels
          width={width}
          height={height}
          offset={offset}
          xKey={xKey}
          xBandwidth={xBandwidth}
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
    xBandwidth: number;
    focusedYKey?: string | null;
    focusedXKey?: string | null;
    width: number;
    height: number;
    offset: OffsetConfig;
    getPointLabel: (datum: Datum) => string | number;
  }
> = React.memo((props) => {
  const {
    series,
    scales,
    xKey,
    xBandwidth,
    focusedYKey,
    focusedXKey,
    width,
    height,
    offset,
    getPointLabel
  } = props;

  const focusedIndex = series[0]?.findIndex((datum) => xKey && focusedXKey === datum?.[xKey]);
  let lastLabel = null;

  return series.map((s) => {
    const data = s.map((datum) => ({
      x: scales.x(datum as Datum),
      y: scales.y(datum as Datum)
    }));

    return s.map((datum, index) => {
      const { x, y } = data[index];
      const { y: prevY } = lastLabel || {};

      const xFocused = Boolean(xKey && focusedXKey === datum?.[xKey]);
      const yFocused = focusedYKey === s.key;

      const withoutLabel =
        (!xFocused || !yFocused) &&
        xBandwidth <= 50 &&
        index % Math.ceil(50 / 2 / xBandwidth) !== 0;

      const label = !withoutLabel && getPointLabel(datum);

      const side = prevY && y > prevY && y - prevY < 18 ? 'bottom' : 'top';
      const yOffset = xBandwidth <= 50 && side === 'bottom' ? TEXT_SIZE + 10 : -6;

      lastLabel = {
        y: y + yOffset
      };

      return (
        <React.Fragment key={`${normalizeKey(s.key)}-${normalizeKey(datum?.[xKey])}-group`}>
          <Circle x={x} y={y} xFocused={xFocused} yFocused={yFocused} />
          <ChartLabel
            x={x}
            y={y + yOffset}
            width={0}
            yMin={-(offset?.top || 0)}
            xMax={width}
            yMax={height}
            opacity={label && yFocused ? 1 : 0}
            className={classNames(
              xFocused ? 'font-semibold' : '',
              xFocused ? 'delay-0' : !yFocused ? 'delay-50' : 'delay-500',
              !(label && yFocused) && side === 'bottom' ? '-translate-y-1' : ''
            )}
            pointerEvents={'none'}
          >
            {label}
          </ChartLabel>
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
      <circle
        cx={x}
        cy={y}
        r={yFocused ? (xFocused ? 6 : 3) : 0}
        fill={'white'}
        stroke={'black'}
        strokeWidth={1}
        pointerEvents={'none'}
        className={classNames(
          'transition-all duration-300',
          xFocused ? 'delay-0' : !yFocused ? 'delay-50' : 'delay-300'
        )}
      />
      <circle
        cx={x}
        cy={y}
        className={classNames(
          `fill-primary-5 stroke-black/50 transition-all duration-300`,
          xFocused ? 'delay-0' : !yFocused ? 'delay-50' : 'delay-300'
        )}
        r={yFocused && xFocused ? 3 : 0}
        strokeWidth={yFocused && xFocused ? 1 : 0}
        pointerEvents={'none'}
      />
    </>
  );
});
