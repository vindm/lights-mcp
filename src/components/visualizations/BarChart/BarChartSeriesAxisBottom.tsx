import { AxisBottom, TickRendererProps } from '@visx/axis';
import { AnyScaleBand } from '@visx/shape/lib/types';
import React, { Dispatch, SetStateAction, useContext } from 'react';
import { classNames } from '#/packages/ui';
import { getAdBreakdownItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import { BarChartContext } from '#/src/components/visualizations/BarChart/BarChartContext';
import { SVGLabel, SVGThumbnail } from '#/src/components/visualizations/BarChart/SVGThumbnail';
import {
  axisLineClassName,
  formatBreakdownLabel,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';
import { Breakdown } from '#/src/types/Breakdown';

export const BarChartSeriesAxisBottom: React.FC<{
  width: number;
  height: number;
  xScale: AnyScaleBand;
  numTicks?: number;
  breakdown: Breakdown;
  includeThumbnail?: boolean;
  focusedKey: string | null;
  setFocusedKey: Dispatch<SetStateAction<string | null>>;
}> = (props) => {
  const {
    numTicks,
    height,
    width,
    xScale,
    breakdown,
    includeThumbnail,
    focusedKey,
    setFocusedKey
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
            focusedKey={focusedKey}
            setFocusedKey={setFocusedKey}
            breakdown={breakdown}
            includeThumbnail={includeThumbnail}
          />
        )}
      />
    </svg>
  );
};

const SeriesTick = (
  props: TickRendererProps & {
    focusedKey: string | null;
    setFocusedKey: Dispatch<SetStateAction<string | null>>;
    breakdown: Breakdown;
    includeThumbnail?: boolean;
  }
) => {
  const { breakdown, includeThumbnail, focusedKey, setFocusedKey, formattedValue } = props;

  const context = useContext(BarChartContext);
  const item = context.data.find((it) => it[breakdown] === formattedValue);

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
        setFocusedKey((prev) => (prev === item[breakdown] ? null : prev));
      }}
      onClick={() => context.openData(item)}
    >
      <rect
        x={props.x - context.xBandwidth / 2}
        y={props.y - 10 - 8}
        className={classNames(
          'fill-transparent opacity-60 transition-all pointer-events-none rounded',
          isBreakdownAxisFocused ? 'fill-gray-100 ' : 'group-hover/info:fill-gray-100',
          isBreakdownAxisFocused
            ? 'stroke-neutral-2 stroke-1'
            : 'group-hover/info:stroke-neutral-2 group-hover/info:stroke-1'
        )}
        width={context.xBandwidth}
        height={72 + 15 + 4}
      />
      {withImage ? (
        <SVGThumbnail
          x={props.x}
          y={props.y}
          size={48}
          loading={isLoading}
          color={context.xColorScale(item[breakdown])}
          href={item?.['thumbnailUrl']}
          clipPath='inset(0% round 2px)'
          xBandwidth={context.xBandwidth}
          onClick={(e) => {
            e.stopPropagation();
            context.openMedia(item);
          }}
        />
      ) : null}
      {truncatedText ? (
        <SVGLabel
          x={props.x}
          y={props.y + (withImage ? 48 + 14 : 4)}
          width={context.xBandwidth}
          title={truncatedText}
          loading={isLoading}
          onClick={(e) => {
            e.stopPropagation();
            context.openData(item);
          }}
        />
      ) : null}
      {context.includeThumbnail && item ? null : (
        <SVGLabel
          x={props.x}
          y={props.y + 14 + 4 + 4}
          width={context.xBandwidth}
          title={item?.countAdId && getAdBreakdownItemsCountLabel(item)}
          loading={isLoading}
          className={'fill-gray-500'}
        />
      )}
    </g>
  );
};
