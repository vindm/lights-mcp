import React, { useCallback, useContext } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { classNames } from '#/packages/ui';
import { getFieldLabel } from '#/src/components/visualizations/BarChart/utils';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { OffsetConfig } from '#/src/components/visualizations/Chart/types';
import { LineChartCursor } from '#/src/components/visualizations/LineChart/LineChartCursor';
import { LineChartLabels } from '#/src/components/visualizations/LineChart/LineChartLabels';
import { AreaSeries } from '#/src/components/visualizations/LineChart/series/AreaSeries';
import { LineSeries } from '#/src/components/visualizations/LineChart/series/LineSeries';
import { Datum, SeriesConfig, TooltipData } from '#/src/components/visualizations/LineChart/types';
import { ColorScale, normalizeKey } from '#/src/components/visualizations/utils';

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

    const { adsAccountIds, currency, disableScales } = useContext(ChartContext);
    const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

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
        {!disableScales && focusedKey ? (
          <use data-group-id={focusedKey} xlinkHref={`#${id}-${normalizeKey(focusedKey)}`} />
        ) : null}

        {!disableScales && tooltipData ? (
          <LineChartCursor x={x} y={y} width={width} height={height} offset={offset} />
        ) : null}

        {disableScales ? null : (
          <LineChartLabels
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
        )}
      </svg>
    );
  }
);
