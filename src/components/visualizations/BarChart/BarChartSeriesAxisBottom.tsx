import { EllipsisVerticalIcon } from '@heroicons/react/20/solid';
import { useLayoutEffect } from '@react-aria/utils';
import { AxisBottom, TickRendererProps } from '@visx/axis';
import { Group } from '@visx/group';
import { AnyScaleBand } from '@visx/shape/lib/types';
import React, { useContext, useRef, useState } from 'react';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { normalizeBreakdownTitle } from '#/packages/model-field/utils/normalizeBreakdownTitle';
import { classNames } from '#/packages/ui';
import { getAdBreakdownItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import {
  SVGLabel,
  SVGThumbnail,
  textEllipsis
} from '#/src/components/visualizations/BarChart/SVGThumbnail';
import {
  VERTICAL_TEXT_SIZE,
  useBottomBarLayout
} from '#/src/components/visualizations/BarChart/useBottomBarLayout';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import {
  ColorScale,
  axisLineClassName,
  formatBreakdownLabel,
  normalizeKey,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';
import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ReportItemDropdown } from '../../Report/ReportItemDropdown';
import { useReportItemActions } from '../../Report/useReportItemActions';

const tickLabelClassname = 'series-tick-label';

export const BarChartSeriesAxisBottom: React.FC<
  Pick<ChartProps, 'openData' | 'openMedia'> & {
    data: AdBreakdownResult['result'];
    left?: number;
    top?: number;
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
> = React.memo((props) => {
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
    openData,
    openMedia,
    onExclude,
    xKey
  } = props;

  const [updating, setUpdating] = useState(false);

  const isVertical = xBandwidth < 60 || (!includeThumbnail && xBandwidth < 117);

  const ref = useRef<SVGElement>(null);

  const { id, adsAccountIds } = useContext(ChartContext);
  const adsAccounts = useModelAdsAccounts(id, adsAccountIds);

  useLayoutEffect(() => {
    updating || setUpdating(true);

    if (showPlaceholder || !xBandwidth || !ref.current) {
      return;
    }

    const labels = ref.current.querySelectorAll<SVGTextElement>(`.${tickLabelClassname}`);
    const width = isVertical ? VERTICAL_TEXT_SIZE : xBandwidth - (xBandwidth > 100 ? 16 : 8);

    labels.forEach((elem) => {
      textEllipsis(elem, elem.dataset.title || '', width);
    });

    setUpdating(false);
  });

  return (
    <svg ref={ref} width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <AxisBottom
        left={left}
        top={top}
        scale={xScale}
        numTicks={numTicks}
        axisLineClassName={axisLineClassName}
        tickLineProps={{ className: tickLineClassName, pointerEvents: 'none' }}
        tickLabelProps={{ className: tickLabelClassName, transform: 'rotate(45deg)' }}
        tickComponent={(props) => {
          const item = data?.find(
            (it) => it[breakdownField?.propertyName] === props.formattedValue
          );

          const title = normalizeBreakdownTitle({
            adsAccounts,
            data: item,
            propertyName: breakdownField?.propertyName,
            title: props.formattedValue
          });

          return (
            <SeriesTick
              {...props}
              formattedValue={title}
              index={data?.indexOf(item)}
              loading={Boolean(showPlaceholder || props.formattedValue?.startsWith('placeholder'))}
              updating={updating}
              isVertical={isVertical}
              item={item}
              height={height}
              breakdownField={breakdownField}
              xBandwidth={xBandwidth}
              xColorScale={xColorScale}
              includeThumbnail={includeThumbnail}
              isBreakdownAxisFocused={focusedKey === item?.[breakdownField?.propertyName]}
              openData={openData}
              openMedia={openMedia}
              onExclude={onExclude}
              xKey={xKey}
            />
          );
        }}
      />
    </svg>
  );
});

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
      openMedia,
      onExclude,
      xKey
    } = props;

    const breakdown = breakdownField?.propertyName;

    const formattedText = formatBreakdownLabel(breakdown, formattedValue || '');

    const { withTitle, withSubTitle, withImage, imageSize, imageY, labelY, subLabelY } =
      useBottomBarLayout({
        top: props.y,
        isVertical,
        xBandwidth,
        hasImage: loading || (item && (includeThumbnail ?? true)),
        hasTitle: loading || Boolean(formattedText),
        hasSubTitle:
          loading || Boolean(![Breakdown.AD_ID, Breakdown.CREATIVE_ID].includes(breakdown) && item)
      });

    const labelWidth = isVertical
      ? 80
      : formattedText && !loading
        ? xBandwidth - (xBandwidth > 100 ? 16 : 8)
        : Math.min(xBandwidth * 0.65, 150);

    const { items, isOpen, setIsOpen } = useReportItemActions({
      item,
      openMedia,
      openData,
      onExclude: (item) => onExclude(xKey, item?.[xKey])
      // onExclude: onExclude(xKey, item?.[xKey])
    });

    return (
      <Group
        className={classNames(
          'group/info',
          isVertical ? '' : 'bars-group-trigger',
          openData ? 'cursor-pointer' : ''
        )}
        pointerEvents={isVertical ? undefined : 'all'}
        data-group-index={isVertical ? undefined : index}
        data-group-key={isVertical ? undefined : item?.[breakdown]}
        top={-18}
        left={props.x}
      >
        {isVertical ? null : (
          <rect
            y={props.y}
            x={0 - xBandwidth / 2}
            className={classNames(
              'fill-transparent opacity-60 transition-all rounded',
              isBreakdownAxisFocused ? 'fill-gray-100 ' : 'group-hover/info:fill-gray-100',
              isBreakdownAxisFocused
                ? 'stroke-neutral-200 stroke-1'
                : 'group-hover/info:stroke-neutral-200 group-hover/info:stroke-1'
            )}
            width={xBandwidth}
            height={height}
            pointerEvents={'all'}
            data-group-index={index}
            data-group-key={item?.[breakdown]}
          />
        )}

        {!isVertical && withImage ? (
          <foreignObject x='16' y='20' width='30' height='40' className='absolute z-[99999]'>
            <div className='absolute w-full h-full group z-[99999] flex items-start justify-start'>
              <ReportItemDropdown
                items={items}
                open={isOpen}
                onOpenChange={setIsOpen}
                color={'neutral'}
                buttonProps={{ noBorder: true, style: { width: xBandwidth / 7, maxWidth: 24 } }}
                buttonClassName={classNames(
                  'mx-auto',
                  isOpen && 'bg-opacity-100',
                  isBreakdownAxisFocused && 'opacity-100'
                )}
                icon={EllipsisVerticalIcon}
              />
            </div>
          </foreignObject>
        ) : null}

        {withImage ? (
          <SVGThumbnail
            y={imageY}
            size={imageSize}
            imageSize={[Breakdown.AD_ACCOUNT_ID, Breakdown.PLATFORM].includes(breakdown) ? 24 : 36}
            width={xBandwidth}
            loading={loading}
            color={breakdown && xColorScale?.(item?.[breakdown])}
            href={item?.['thumbnailUrl']}
            clipPath='inset(0% round 2px)'
            onClick={
              openMedia
                ? (e) => {
                    e.stopPropagation();
                    openMedia?.(item);
                  }
                : undefined
            }
          />
        ) : null}

        {isVertical ? (
          <rect
            y={props.y}
            x={0 - xBandwidth / 2}
            width={xBandwidth}
            height={30}
            fill={'none'}
            className={classNames('bars-group-trigger', openData ? 'cursor-pointer' : '')}
            pointerEvents={'all'}
            data-group-index={index}
            data-group-key={item?.[breakdown]}
          />
        ) : null}

        <g
          transformOrigin={isVertical ? `${0} ${labelY}` : ''}
          className={classNames(
            isVertical ? '-rotate-[45deg] bars-group-trigger' : '',
            openData ? 'cursor-pointer' : ''
          )}
          pointerEvents={isVertical ? 'all' : undefined}
          data-group-index={isVertical ? index : undefined}
          data-group-key={isVertical ? item?.[breakdown] : undefined}
        >
          {withTitle ? (
            <SVGLabel
              className={classNames(
                tickLabelClassname,
                'font-sans font-medium',
                isBreakdownAxisFocused ? 'fill-black' : 'fill-gray-700',
                isVertical ? '-translate-x-1/2' : ''
              )}
              key={normalizeKey([props.x, labelY, isVertical, xBandwidth, formattedText].join(''))}
              textAnchor={'middle'}
              x={0}
              y={labelY}
              width={labelWidth}
              style={{
                transformBox: 'fill-box'
              }}
              title={formattedText.slice(0, 100)}
              loading={loading}
              updating={updating}
              pointerEvents={'none'}
              onClick={
                openData
                  ? (e) => {
                      e.stopPropagation();
                      openData?.(item);
                    }
                  : undefined
              }
            />
          ) : null}
          {withSubTitle ? (
            <SVGLabel
              className={'fill-gray-500'}
              x={0}
              y={subLabelY}
              textAnchor={'middle'}
              width={30}
              style={{ transformBox: 'fill-box' }}
              title={(item?.countAdId && getAdBreakdownItemsCountLabel(item)) || '5 ads'}
              loading={loading}
            />
          ) : null}
          {isVertical ? (
            <rect x={-100} y={labelY / 2} width={104} height={xBandwidth} fill={'none'} />
          ) : null}
        </g>
      </Group>
    );
  }
);
