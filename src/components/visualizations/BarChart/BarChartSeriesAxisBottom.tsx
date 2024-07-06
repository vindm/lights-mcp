import { AxisBottom, TickRendererProps } from '@visx/axis';
import { Group } from '@visx/group';
import { AnyScaleBand } from '@visx/shape/lib/types';
import React, { useLayoutEffect, useState } from 'react';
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

export const calcBottomBarLayout = (props: {
  top?: number;
  xBandwidth: number;
  hasImage: boolean;
  hasTitle: boolean;
  hasSubTitle: boolean;
  hasScroll?: boolean;
}) => {
  const { top = 0, xBandwidth, hasImage, hasTitle, hasSubTitle, hasScroll } = props;
  const isVertical = xBandwidth < 50;

  const padSize = 8;
  const textSize = 14.5;
  const textSpaceSize = 2;
  const scrollBarSize = 30;
  const verticalTextSize = 81;

  const withImage = hasImage && !isVertical;
  const withTitle = hasTitle;
  const withSubTitle = hasSubTitle && !isVertical;

  const imageSize = withImage ? Math.min(36, xBandwidth * 0.75) + 4 : 0;
  const titleSize = withTitle ? (isVertical ? verticalTextSize : textSize) : 0;
  const subTitleSize = withSubTitle ? textSize : 0;

  const imageY = top;
  const titleY: number = imageY;
  const subTitleY: number = titleY + (withTitle ? titleSize + textSpaceSize : 0);

  const barSize: number =
    padSize + subTitleY + subTitleSize + padSize + (hasScroll ? scrollBarSize : 0);

  return {
    padSize,
    textSize,
    textSpaceSize,
    scrollBarSize,
    imageSize,

    imageY,
    labelY: titleY,
    subLabelY: subTitleY,
    isVertical,

    barSize
  };
};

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
    left = 0,
    top = 0,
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
    openMedia,
    onPointerMove,
    onPointerLeave
  } = props;

  const [updating, setUpdating] = useState(true);

  useLayoutEffect(() => {
    setUpdating(true);

    if (!xBandwidth) {
      return;
    }

    const labels = document.querySelectorAll<SVGTextElement>(`.${tickLabelClassname}`);
    const width = xBandwidth < 50 ? 100 : xBandwidth - 16;

    labels.forEach((elem) => {
      textEllipsis(elem, elem.dataset.title || '', width);
    });

    setUpdating(false);
  });

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <AxisBottom
        left={left}
        top={top}
        scale={xScale}
        numTicks={numTicks}
        axisLineClassName={axisLineClassName}
        tickLineProps={{ className: tickLineClassName }}
        tickLabelProps={{ className: tickLabelClassName, transform: 'rotate(45deg)' }}
        tickComponent={(props) => (
          <SeriesTick
            {...props}
            index={data.findIndex(
              (it) => it[breakdownField?.propertyName] === props.formattedValue
            )}
            loading={Boolean(showPlaceholder || props.formattedValue?.startsWith('placeholder'))}
            updating={updating}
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

const SeriesTick = React.memo(
  (
    props: TickRendererProps &
      Pick<ChartProps, 'openData' | 'openMedia'> & {
        item: any;
        focusedKey?: string | null;
        setFocusedKey(key?: string | null): void;
        breakdownField?: ModelField;
        xColorScale: ColorScale;
        xBandwidth: number;
        updating?: boolean;
        loading?: boolean;
        includeThumbnail?: boolean;
      }
  ) => {
    const {
      item,
      index,
      loading,
      updating,
      breakdownField,
      xBandwidth,
      includeThumbnail,
      focusedKey,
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
    const imageSize = withImage ? Math.min(36, xBandwidth * 0.75) : 0;

    const { imageY, labelY, subLabelY, isVertical } = calcBottomBarLayout({
      top: props.y,
      xBandwidth,
      hasImage: item && includeThumbnail,
      hasTitle: Boolean(truncatedText),
      hasSubTitle: ![Breakdown.AD_ID, Breakdown.CREATIVE_ID].includes(breakdown) && item
    });

    return (
      <Group
        className={classNames('bars-group-trigger group/info cursor-pointer')}
        pointerEvents={'bounding-box'}
        data-group-index={index}
        data-group-key={item[breakdown]}
      >
        {isVertical ? null : (
          <rect
            y={0}
            x={props.x - xBandwidth / 2}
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
        )}
        {withImage ? (
          <SVGThumbnail
            x={props.x}
            y={imageY}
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
        <g
          transformOrigin={isVertical ? `${props.x}px ${labelY}px` : ''}
          className={classNames(isVertical ? '-rotate-[45deg]' : '')}
        >
          {truncatedText ? (
            <SVGLabel
              className={classNames(tickLabelClassname, isVertical ? '-translate-x-full' : '')}
              key={[props.x, labelY, isVertical, xBandwidth, truncatedText].join('')}
              textAnchor={isVertical ? 'start' : 'middle'}
              x={props.x + (isVertical ? 4 : 0)}
              y={imageY}
              width={xBandwidth}
              style={{
                transformBox: 'fill-box',
                fontWeight: isVertical && isBreakdownAxisFocused ? 'bold' : '500'
              }}
              title={truncatedText}
              loading={loading}
              updating={updating}
              onClick={(e) => {
                e.stopPropagation();
                openData?.(item);
              }}
            />
          ) : null}
          {!isVertical && ![Breakdown.AD_ID, Breakdown.CREATIVE_ID].includes(breakdown) && item ? (
            <SVGLabel
              className={classNames('fill-gray-500', isVertical ? '-translate-x-full' : '')}
              x={props.x + (isVertical ? 4 : 0)}
              y={subLabelY + (isVertical ? 10 : 0)}
              width={xBandwidth}
              textAnchor={isVertical ? 'start' : 'middle'}
              style={{ transformBox: 'fill-box' }}
              title={item?.countAdId && getAdBreakdownItemsCountLabel(item)}
              loading={loading}
            />
          ) : null}
        </g>
      </Group>
    );
  }
);
