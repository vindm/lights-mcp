import { AxisBottom, TickRendererProps } from '@visx/axis';
import { Group } from '@visx/group';
import { AnyScaleBand } from '@visx/shape/lib/types';
import React, { useEffect, useLayoutEffect, useState } from 'react';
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

const padSize = 8;
const textSize = 14.5;
const textSpaceSize = 1;
const scrollBarSize = 30;
const verticalTextSize = 81;

export const calcBottomBarLayout = (props: {
  top?: number;
  xBandwidth: number;
  isVertical?: boolean;
  hasImage: boolean;
  hasTitle: boolean;
  hasSubTitle: boolean;
  hasScroll?: boolean;
}) => {
  const {
    top = 0,
    xBandwidth,
    hasImage,
    hasTitle,
    hasSubTitle,
    hasScroll,
    isVertical = xBandwidth < 50
  } = props;

  const withImage: boolean = hasImage && !isVertical;
  const withTitle: boolean = hasTitle;
  const withSubTitle: boolean = hasSubTitle && !isVertical;

  const imageSize: number = withImage ? Math.min(36, xBandwidth * 0.75) : 0;
  const titleSize: number = withTitle ? (isVertical ? verticalTextSize : textSize) : 0;
  const subTitleSize: number = withSubTitle ? textSize : 0;

  const imageY: number = top + 4 + padSize;
  const titleY: number = imageY + (withImage ? imageSize + 4 + padSize : 0);
  const subTitleY: number = titleY + (withTitle ? titleSize + textSpaceSize : 0);

  const barSize: number =
    subTitleY + subTitleSize + textSpaceSize + (hasScroll ? scrollBarSize : 0);

  return {
    padSize,
    textSize,
    textSpaceSize,
    scrollBarSize,

    withImage,
    imageSize,
    withTitle,
    titleSize,
    withSubTitle,
    subTitleSize,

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

  const isVertical = xBandwidth < 55;

  useEffect(() => {
    setUpdating(true);

    if (!xBandwidth) {
      return;
    }

    const labels = document.querySelectorAll<SVGTextElement>(`.${tickLabelClassname}`);
    const width = isVertical ? 100 : xBandwidth - (xBandwidth > 100 ? 16 : 8);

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
        tickComponent={(props) => {
          const item = data?.find(
            (it) => it[breakdownField?.propertyName] === props.formattedValue
          );

          return (
            <SeriesTick
              {...props}
              index={data?.indexOf(item)}
              loading={Boolean(showPlaceholder || props.formattedValue?.startsWith('placeholder'))}
              updating={updating}
              isVertical={isVertical}
              item={item}
              height={height}
              setFocusedKey={setFocusedKey}
              breakdownField={breakdownField}
              xBandwidth={xBandwidth}
              xColorScale={xColorScale}
              includeThumbnail={includeThumbnail}
              isBreakdownAxisFocused={focusedKey === item?.[breakdownField?.propertyName]}
              openData={openData}
              openMedia={openMedia}
            />
          );
        }}
      />
    </svg>
  );
};

const SeriesTick = React.memo(
  (
    props: TickRendererProps &
      Pick<ChartProps, 'openData' | 'openMedia'> & {
        item: any;
        index: number;
        setFocusedKey(key?: string | null): void;
        breakdownField?: ModelField;
        xColorScale: ColorScale;
        xBandwidth: number;
        updating?: boolean;
        loading?: boolean;
        includeThumbnail?: boolean;
        isVertical?: boolean;
        isBreakdownAxisFocused?: boolean;
      }
  ) => {
    const {
      item,
      index,
      loading,
      updating,
      breakdownField,
      xBandwidth,
      isVertical,
      includeThumbnail,
      isBreakdownAxisFocused,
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

    const { withTitle, withSubTitle, withImage, imageSize, imageY, labelY, subLabelY } =
      calcBottomBarLayout({
        top: props.y,
        isVertical,
        xBandwidth,
        hasImage: loading || (item && includeThumbnail),
        hasTitle: loading || Boolean(truncatedText),
        hasSubTitle:
          loading || (![Breakdown.AD_ID, Breakdown.CREATIVE_ID].includes(breakdown) && item)
      });

    const labelWidth = isVertical
      ? 80
      : truncatedText && !loading
        ? xBandwidth - (xBandwidth > 100 ? 16 : 8)
        : Math.min(xBandwidth * 0.65, 150);

    return (
      <Group
        top={-18}
        left={props.x}
        className={classNames('bars-group-trigger group/info cursor-pointer')}
        pointerEvents={'bounding-box'}
        data-group-index={index}
        data-group-key={item[breakdown]}
      >
        {isVertical ? null : (
          <rect
            y={props.y}
            x={0 - xBandwidth / 2}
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
          transformOrigin={isVertical ? `${0} ${labelY}` : ''}
          className={classNames(isVertical ? '-rotate-[45deg]' : '')}
        >
          {withTitle ? (
            <SVGLabel
              className={classNames(
                tickLabelClassname,
                'font-medium',
                isBreakdownAxisFocused ? 'fill-black' : 'fill-gray-600',
                isVertical ? '-translate-x-1/2' : ''
              )}
              key={[props.x, labelY, isVertical, xBandwidth, truncatedText].join('')}
              textAnchor={'middle'}
              x={0}
              y={labelY}
              width={labelWidth}
              style={{
                transformBox: 'fill-box'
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
          {withSubTitle ? (
            <SVGLabel
              className={classNames('fill-gray-500', isVertical ? '-translate-x-full' : '')}
              x={0}
              y={subLabelY}
              width={60}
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
