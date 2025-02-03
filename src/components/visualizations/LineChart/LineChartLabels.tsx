import React from 'react';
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

  let lastLabel = null;

  return series.map((s) => {
    const data = s.map((datum) => ({
      x: scales.x(datum as Datum),
      y: scales.y(datum as Datum),
      previousPeriod: datum.previousPeriod,
      prev: {
        y: scales.y({ ...datum, y: datum.prev?.y || 0 } as Datum)
      }
    }));

    return s.map((datum, index) => {
      const { x, y, prev } = data[index];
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

      return [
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
              xFocused ? 'font-medium' : '',
              xFocused ? 'delay-0' : !yFocused ? 'delay-50' : 'delay-500',
              !(label && yFocused) && side === 'bottom' ? '-translate-y-1' : ''
            )}
            pointerEvents={'none'}
          >
            {label}
          </ChartLabel>
        </React.Fragment>,

        prev ? (
          <React.Fragment
            key={`${normalizeKey(s.key)}-${normalizeKey(datum?.[xKey])}-group-compare`}
          >
            <Circle x={x} y={prev?.y} xFocused={xFocused} yFocused={yFocused} />
          </React.Fragment>
        ) : null
      ];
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
