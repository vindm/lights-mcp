import { AxisBottom, TickRendererProps } from '@visx/axis';
import { Group } from '@visx/group';
import { AnyScaleBand } from '@visx/shape/lib/types';
import React, { useDeferredValue, useEffect, useLayoutEffect, useState } from 'react';
import { classNames, useWhyDidYouUpdate } from '#/packages/ui';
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
    const width = xBandwidth < 50 ? 80 : xBandwidth * 0.9;

    labels.forEach((elem) => {
      textEllipsis(elem, elem.dataset.title || '', width);
    });

    setUpdating(false);
  });

  useWhyDidYouUpdate('axis', props);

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

const SeriesTick = (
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

  const isVertical = xBandwidth < 50;

  const textSize = 15;
  const spaceSize = 0;
  const withImage = item && includeThumbnail && !isVertical;
  const imageSize = withImage ? Math.min(36, xBandwidth * 0.75) : 0;

  const imageY = props.y - 5;
  const labelY = imageY + (withImage ? imageSize + 10 + spaceSize : 0);
  const subLabelY = labelY + (truncatedText ? textSize : 0) + (isVertical ? 0 : spaceSize);

  return (
    <Group
      y={props.y - 8}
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
      <Group
        transformOrigin={isVertical ? `${props.x}px ${labelY}px` : ''}
        className={classNames(isVertical ? '-rotate-[50deg]' : '', '')}
      >
        {truncatedText ? (
          <SVGLabel
            className={classNames(tickLabelClassname, isVertical ? '-translate-x-full' : '')}
            key={[props.x, labelY, isVertical, xBandwidth, truncatedText].join('')}
            textAnchor={isVertical ? 'start' : 'middle'}
            alignmentBaseline='hanging'
            x={props.x}
            y={labelY + (isVertical ? -10 : 0)}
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
            x={props.x + (isVertical ? 4 : 0)}
            y={subLabelY + (isVertical ? 10 : 0)}
            textAnchor={isVertical ? 'start' : 'middle'}
            style={{ transformBox: 'fill-box' }}
            alignmentBaseline='hanging'
            width={xBandwidth}
            title={item?.countAdId && getAdBreakdownItemsCountLabel(item)}
            loading={loading}
            className={classNames('fill-gray-500', isVertical ? '-translate-x-full' : '')}
          />
        ) : null}
      </Group>
    </Group>
  );
};
