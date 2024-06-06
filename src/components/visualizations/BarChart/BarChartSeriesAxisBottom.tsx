import { AxisBottom, TickRendererProps } from '@visx/axis';
import { AnyScaleBand } from '@visx/shape/lib/types';
import React, { Dispatch, SetStateAction } from 'react';
import { classNames } from '#/packages/ui';
import { getAdBreakdownItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import { SVGLabel, SVGThumbnail } from '#/src/components/visualizations/BarChart/SVGThumbnail';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import {
  ColorScale,
  axisLineClassName,
  formatBreakdownLabel,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';
import { Breakdown } from '#/src/types/Breakdown';

export const BarChartSeriesAxisBottom: React.FC<
  Pick<ChartProps, 'openData' | 'openMedia'> & {
    data: any[];
    width: number;
    height: number;
    xScale: AnyScaleBand;
    xColorScale: ColorScale;
    xBandwidth: number;
    numTicks?: number;
    breakdown: Breakdown;
    includeThumbnail?: boolean;
    focusedKey: string | null;
    setFocusedKey: Dispatch<SetStateAction<string | null>>;
  }
> = (props) => {
  const {
    data,
    numTicks,
    height,
    width,
    xScale,
    breakdown,
    xBandwidth,
    xColorScale,
    includeThumbnail,
    focusedKey,
    setFocusedKey,
    openData,
    openMedia
  } = props;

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
            item={data.find((it) => it[breakdown] === props.formattedValue)}
            focusedKey={focusedKey}
            setFocusedKey={setFocusedKey}
            breakdown={breakdown}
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
      focusedKey: string | null;
      setFocusedKey: Dispatch<SetStateAction<string | null>>;
      breakdown: Breakdown;
      xColorScale: ColorScale;
      xBandwidth: number;
      includeThumbnail?: boolean;
    }
) => {
  const {
    item,
    breakdown,
    xBandwidth,
    includeThumbnail,
    focusedKey,
    setFocusedKey,
    formattedValue,
    xColorScale,
    openData,
    openMedia
  } = props;

  if (!item) {
    return;
  }

  const formattedText = formatBreakdownLabel(breakdown, formattedValue || '');
  const truncatedText =
    formattedText.length > 15 ? formattedText.substring(0, 15) + '...' : formattedText;

  const isBreakdownAxisFocused = focusedKey === item[breakdown];

  const isLoading = formattedText.startsWith('placeholder');

  const withImage = item && includeThumbnail;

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
        height={72 + 15 + 4}
      />
      {withImage ? (
        <SVGThumbnail
          x={props.x}
          y={props.y}
          size={48}
          loading={isLoading}
          color={xColorScale(item[breakdown])}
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
          x={props.x}
          y={props.y + (withImage ? 48 + 14 : 4)}
          width={xBandwidth}
          title={truncatedText}
          loading={isLoading}
          onClick={(e) => {
            e.stopPropagation();
            openData?.(item);
          }}
        />
      ) : null}
      {includeThumbnail && item ? null : (
        <SVGLabel
          x={props.x}
          y={props.y + 14 + 4 + 4}
          width={xBandwidth}
          title={item?.countAdId && getAdBreakdownItemsCountLabel(item)}
          loading={isLoading}
          className={'fill-gray-500'}
        />
      )}
    </g>
  );
};
