import React, { memo, useMemo } from 'react';
import { classNames } from '#/packages/ui';
import { TEXT_SIZE } from '#/src/components/visualizations/BarChart/useBottomBarLayout';
import { ChartLabel } from '#/src/components/visualizations/Chart/ChartLabel';
import { OffsetConfig } from '#/src/components/visualizations/Chart/types';
import { Datum, SeriesConfig } from '#/src/components/visualizations/LineChart/types';
import { normalizeKey } from '#/src/components/visualizations/utils';

export const LineChartLabels: React.FC<
  SeriesConfig<number> & {
    xKey?: string;
    xBandwidth: number;
    focusedSeriesKey?: string | null;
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
    xBandwidth,
    focusedSeriesKey,
    focusedXKey,
    width,
    height,
    offset,
    getPointLabel
  } = props;

  const items = useMemo(() => {
    const res: {
      key: string;
      datum: any;
      x: number;
      y: number;
      prevY: number;
      side: string;
      yOffset: number;
      withoutLabel: boolean;
    }[] = [];

    series.forEach((s) => {
      const data = s.map((datum) => ({
        x: scales.x(datum as Datum),
        y: scales.y(datum as Datum),
        previousPeriod: datum.previousPeriod,
        prev: datum.prev
          ? {
              y: scales.y({ ...datum, y: datum.prev?.y || 0 } as Datum)
            }
          : null
      }));

      s.forEach((datum, index) => {
        const { x, y, prev } = data[index];
        const prevY = res[res.length - 1]?.y || 0 + res[res.length - 1]?.yOffset || 0;

        const withoutLabel = xBandwidth <= 50 && index % Math.ceil(50 / 2 / xBandwidth) !== 0;

        const side = prevY && y > prevY && y - prevY < 18 ? 'bottom' : 'top';
        const yOffset = xBandwidth <= 50 && side === 'bottom' ? TEXT_SIZE + 10 : -6;

        res.push({
          key: s.key,
          datum,
          x,
          y,
          prevY: prev?.y,
          side,
          yOffset,
          withoutLabel
        });
      });
    });

    return res;
  }, [series, scales.x, scales.y, xBandwidth]);

  return items.map((props, index) => {
    const { key, datum, x, y, prevY, side, yOffset, withoutLabel } = props;

    const xFocused = focusedXKey === datum?.x;
    const seriesFocused = focusedSeriesKey === key;

    const finalWithoutLabel = (!xFocused || !seriesFocused) && withoutLabel;
    const label = !finalWithoutLabel && datum && getPointLabel(datum);

    return (
      <LineChartLabelItem
        key={`${normalizeKey(key)}-${normalizeKey(datum?.x)}-${index}-group`}
        x={x}
        y={y}
        yMin={-(offset?.top || 0)}
        xMax={width}
        yMax={height}
        prevY={prevY}
        yOffset={yOffset}
        xFocused={xFocused}
        seriesFocused={seriesFocused}
        side={side}
        label={label}
      />
    );
  });
});

const LineChartLabelItem = memo<{
  x: number;
  y: number;
  prevY?: number;
  yOffset: number;
  xFocused: boolean;
  seriesFocused: boolean;
  label?: string;
  side: string;
  yMin: number;
  yMax: number;
  xMax: number;
}>((props) => {
  const { x, y, prevY, yOffset, xFocused, seriesFocused, label, side, yMin, yMax, xMax } = props;

  return (
    <>
      <Circle x={x} y={y} xFocused={xFocused} yFocused={seriesFocused} />
      <ChartLabel
        x={x}
        y={y + yOffset}
        width={0}
        yMin={yMin}
        yMax={yMax}
        xMax={xMax}
        opacity={label && seriesFocused ? 1 : 0}
        className={classNames(
          xFocused ? 'font-medium' : '',
          xFocused ? 'delay-0' : !seriesFocused ? 'delay-50' : 'delay-500',
          !(label && seriesFocused) && side === 'bottom' ? '-translate-y-1' : ''
        )}
        pointerEvents={'none'}
      >
        {label}
      </ChartLabel>
      {typeof prevY === 'number' && prevY ? (
        <Circle x={x} y={prevY} xFocused={xFocused} yFocused={seriesFocused} />
      ) : null}
    </>
  );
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
          xFocused || yFocused ? 'delay-0' : !yFocused ? 'delay-50' : 'delay-300'
        )}
      />
      <circle
        cx={x}
        cy={y}
        className={classNames(
          `fill-primary-500 stroke-black/50 transition-all duration-300`,
          xFocused ? 'delay-0' : !yFocused ? 'delay-50' : 'delay-300'
        )}
        r={yFocused && xFocused ? 3 : 0}
        strokeWidth={yFocused && xFocused ? 1 : 0}
        pointerEvents={'none'}
      />
    </>
  );
});
