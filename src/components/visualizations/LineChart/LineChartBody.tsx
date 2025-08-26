import React, { memo, useCallback } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { classNames } from '#/packages/ui';
import { getFieldLabel } from '#/src/components/visualizations/BarChart/utils';
import { OffsetConfig } from '#/src/components/visualizations/Chart/types';
import { LineChartCursor } from '#/src/components/visualizations/LineChart/LineChartCursor';
import { LineChartLabels } from '#/src/components/visualizations/LineChart/LineChartLabels';
import { AreaSeries } from '#/src/components/visualizations/LineChart/series/AreaSeries';
import { LineSeries } from '#/src/components/visualizations/LineChart/series/LineSeries';
import { Datum, SeriesConfig, TooltipData } from '#/src/components/visualizations/LineChart/types';
import { ColorScale, buildDataAxisKey, normalizeKey } from '#/src/components/visualizations/utils';

export const LineChartBody = memo(
  (
    props: Omit<React.ComponentProps<'svg'>, 'offset'> &
      SeriesConfig<number> & {
        id: string;
        xKey?: string;
        yKey?: string;
        seriesKeys?: string[] | null;
        focusedKey?: string;
        colorScale: ColorScale;
        offset: OffsetConfig;
        width: number;
        height: number;
        xBandwidth: number;
        stacked?: boolean;
        gradient?: boolean;
        positive?: boolean;
        tooltipData?: TooltipData;
      }
  ) => {
    const {
      id,
      xKey,
      yKeys,
      seriesKeys,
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
      adsAccountIds,
      currency,
      disableScales,
      gradient,
      positive,
      ...rest
    } = props;

    const finalFocusedKey = disableScales
      ? null
      : (seriesKeys && buildDataAxisKey(tooltipData, seriesKeys)) || focusedKey;

    const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

    const getPointLabel = useCallback(
      (datum: Datum) => {
        const metricKey = datum.yKey || yKeys?.[0];
        return (
          (datum && metricKey && getFieldLabel(metricKey, datum.y, modelFieldsMap, currency)) || ''
        );
      },
      [currency, modelFieldsMap, yKeys]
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
          <>
            <AreaSeries
              id={id}
              series={series}
              ancestors={ancestors}
              scales={scales}
              focusedKey={finalFocusedKey}
              colorScale={colorScale}
              gradient={gradient}
              positive={positive}
            />
            {gradient ? (
              <LineSeries
                id={id}
                series={series}
                ancestors={ancestors}
                scales={scales}
                focusedKey={finalFocusedKey}
                colorScale={colorScale}
                positive={positive}
              />
            ) : null}
          </>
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
            xBandwidth={xBandwidth}
            series={series}
            scales={scales}
            ancestors={ancestors}
            focusedXKey={xKey && tooltipData?.[xKey]}
            focusedSeriesKey={focusedKey}
            getPointLabel={getPointLabel}
          />
        )}
      </svg>
    );
  }
);
