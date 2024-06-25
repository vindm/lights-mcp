import { AxisBottom, TickRendererProps } from '@visx/axis';
import { AnyScaleBand } from '@visx/shape/lib/types';
import React, { useEffect, useLayoutEffect } from 'react';
import { classNames } from '#/packages/ui';
import { getAdBreakdownItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import {
  SVGLabel,
  SVGThumbnail,
  textEllipsis
} from '#/src/components/visualizations/BarChart/SVGThumbnail';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import {
  ColorScale,
  axisLineClassName,
  formatBreakdownLabel,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { Breakdown } from '#/src/types/Breakdown';
import { ModelField } from '#/src/types/ModelField';

const tickLabelClassname = 'series-tick-label';

export const BarChartSeriesAxisBottom: React.FC<
  Pick<ChartProps, 'openData' | 'openMedia'> & {
    data: AdBreakdownResult['result'];
    width: number;
    height: number;
    xScale: AnyScaleBand;
    xColorScale: ColorScale;
    xBandwidth: number;
    numTicks?: number;
    breakdownField?: ModelField;
    showPlaceholder?: boolean;
    includeThumbnail?: boolean;
    focusedKey?: string | null;
    setFocusedKey(key?: string | null): void;
  }
> = (props) => {
  const {
    data,
    numTicks,
    height,
    width,
    xScale,
    breakdownField,
    xBandwidth,
    xColorScale,
    showPlaceholder,
    includeThumbnail,
    focusedKey,
    setFocusedKey,
    openData,
    openMedia
  } = props;

  useLayoutEffect(() => {
    const labels = document.querySelectorAll<SVGTextElement>(`.${tickLabelClassname}`);

    labels.forEach((elem) => {
      textEllipsis(elem, elem.dataset.title || '', xBandwidth * 0.85);
    });
  }, [data, xBandwidth]);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <AxisBottom
        left={0}
        top={0}
        scale={xScale}
        numTicks={numTicks}
        axisLineClassName={axisLineClassName}
        tickLineProps={{ className: tickLineClassName }}
        tickLabelProps={{ className: tickLabelClassName }}
        tickComponent={(props) => (
          <SeriesTick
            {...props}
            loading={Boolean(showPlaceholder || props.formattedValue?.startsWith('placeholder'))}
            item={data.find((it) => it[breakdownField?.propertyName] === props.formattedValue)}
            height={height}
            focusedKey={focusedKey}
            setFocusedKey={setFocusedKey}
            breakdownField={breakdownField}
            xBandwidth={xBandwidth}
            xColorScale={xColorScale}
            includeThumbnail={includeThumbnail}
            openData={openData}
            openMedia={openMedia}
          />
        )}
      />
    </svg>
  );
};

const SeriesTick = (
  props: TickRendererProps &
    Pick<ChartProps, 'openData' | 'openMedia'> & {
      item: any;
      focusedKey?: string | null;
      setFocusedKey(key?: string | null): void;
      breakdownField?: ModelField;
      xColorScale: ColorScale;
      xBandwidth: number;
      loading?: boolean;
      includeThumbnail?: boolean;
    }
) => {
  const {
    item,
    loading,
    breakdownField,
    xBandwidth,
    includeThumbnail,
    focusedKey,
    setFocusedKey,
    formattedValue,
    xColorScale,
    height,
    openData,
    openMedia
  } = props;

  if (!item) {
    return;
  }

  const breakdown = breakdownField?.propertyName;

  const formattedText = formatBreakdownLabel(breakdown, formattedValue || '');
  const truncatedText = formattedText;

  const isBreakdownAxisFocused = focusedKey === item[breakdown];

  const withImage = item && includeThumbnail;
  const imageSize = 36;
  const imageFinalSize = 40;

  const textHeight = 16;

  return (
    <g
      className={'group/info cursor-pointer'}
      pointerEvents={'bounding-box'}
      onPointerOver={() => {
        setFocusedKey(item[breakdown]);
      }}
      onPointerLeave={() => {
        setFocusedKey(focusedKey === item[breakdown] ? null : focusedKey);
      }}
      onClick={() => openData?.(item)}
    >
      <rect
        x={props.x - xBandwidth / 2}
        y={props.y - 10 - 8}
        className={classNames(
          'fill-transparent opacity-60 transition-all pointer-events-none rounded',
          isBreakdownAxisFocused ? 'fill-gray-100 ' : 'group-hover/info:fill-gray-100',
          isBreakdownAxisFocused
            ? 'stroke-neutral-2 stroke-1'
            : 'group-hover/info:stroke-neutral-2 group-hover/info:stroke-1'
        )}
        width={xBandwidth}
        height={height}
      />
      {withImage ? (
        <SVGThumbnail
          x={props.x}
          y={props.y}
          size={imageSize}
          loading={loading}
          color={breakdown && xColorScale?.(item[breakdown])}
          href={item?.['thumbnailUrl']}
          clipPath='inset(0% round 2px)'
          xBandwidth={xBandwidth}
          onClick={(e) => {
            e.stopPropagation();
            openMedia?.(item);
          }}
        />
      ) : null}
      {truncatedText ? (
        <SVGLabel
          className={tickLabelClassname}
          key={xBandwidth}
          x={props.x}
          y={props.y + (withImage ? imageFinalSize + textHeight / 2 : 0) + 4}
          width={xBandwidth}
          title={truncatedText}
          loading={loading}
          onClick={(e) => {
            e.stopPropagation();
            openData?.(item);
          }}
        />
      ) : null}
      {![Breakdown.AD_ID, Breakdown.CREATIVE_ID].includes(breakdown) && item ? (
        <SVGLabel
          x={props.x}
          y={props.y + (withImage ? imageFinalSize + textHeight / 2 : 0) + 4 + textHeight + 1}
          width={75}
          title={item?.countAdId && getAdBreakdownItemsCountLabel(item)}
          loading={loading}
          className={'fill-gray-500'}
        />
      ) : null}
    </g>
  );
};
