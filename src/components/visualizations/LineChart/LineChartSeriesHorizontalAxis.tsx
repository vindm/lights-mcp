import React, { memo, useEffect, useRef } from 'react';
import { useModelAdsAccounts } from '#/packages/model/hooks/AdBreakdownModel/useModelAdsAccount';
import { normalizeBreakdownTitle } from '#/packages/model-field/utils/normalizeBreakdownTitle';
import { Skeleton, classNames } from '#/packages/ui';
import { getAdBreakdownItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import { ChartThumbnail } from '#/src/components/visualizations/Chart/ChartThumbnail';
import { buildDataAxisKey, placeholderColorScale } from '#/src/components/visualizations/utils';

export const LineChartSeriesHorizontalAxis = memo((props) => {
  const {
    data,
    keys,
    margin,
    showPlaceholder,
    colorScale,
    focusedKey,
    setFocusedKey,
    openData,
    openMedia,
    includeThumbnail,
    countByBreakdown,
    breakdowns,
    disableToolTip,
    id,
    adsAccountIds
  } = props;

  const adsAccounts = useModelAdsAccounts(id, adsAccountIds);

  const handlePointerMove = (e) => {
    const groupId = e.target.closest('[data-group-id]')?.dataset.groupId;
    setFocusedKey(groupId || null);
  };

  const handleClick = (e) => {
    const groupId = e.target.closest('[data-group-id]')?.dataset.groupId;
    const infoGroupId = e.target.closest('[data-info-group-id]')?.dataset.infoGroupId;
    const pictureGroupId = e.target.closest('[data-picture-group-id]')?.dataset.pictureGroupId;

    const datum = data.find((datum) => datum.key === groupId || infoGroupId || pictureGroupId);

    if (!datum) {
      return;
    }

    const method = pictureGroupId ? openMedia : openData;

    method?.(datum);
  };

  const contentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (focusedKey && !showPlaceholder && !disableToolTip) {
      const elements = contentRef.current?.querySelectorAll('[data-group-id]');
      elements?.forEach((element) => {
        if (element.getAttribute('data-group-id') === focusedKey) {
          element.scrollIntoView({
            block: 'nearest',
            inline: 'nearest',
            behavior: 'smooth'
          });
        }
      });
    }
  }, [focusedKey]);

  return (
    <div
      ref={contentRef}
      className='max-w-full w-fit mx-auto flex flex-1 justify-evenly overflow-x-auto scrollbar'
      style={{
        paddingLeft: 0,
        paddingRight: margin.right,
        paddingBottom: 0,
        scrollbarGutter: 'stable'
      }}
      onPointerMove={showPlaceholder || disableToolTip ? undefined : handlePointerMove}
      onPointerOut={() => setFocusedKey(null)}
      onClick={showPlaceholder || disableToolTip ? undefined : handleClick}
    >
      <div
        className={
          'sticky z-10 top-0 left-0 w-4 shrink-0 from-white via-white to-transparent from-0% via-10% to-100% bg-gradient-to-r'
        }
      />
      {keys.map((k) => {
        const firstValue = data.find((d) => buildDataAxisKey(d, breakdowns) === k);

        return (
          <LineChartSeriesHorizontalAxisTick
            key={k}
            id={k}
            breakdowns={breakdowns}
            item={firstValue}
            openData={openData}
            openMedia={openMedia}
            showPlaceholder={showPlaceholder}
            disableToolTip={disableToolTip}
            focusedKey={focusedKey}
            setFocusedKey={setFocusedKey}
            colorScale={colorScale}
            includeThumbnail={includeThumbnail}
            adsAccounts={adsAccounts}
            countByBreakdown={countByBreakdown}
            singleColumn={keys.length === 1}
          />
        );
      })}
      <div
        className={
          'sticky z-10 top-0 right-0 w-4 shrink-0 from-white via-white to-transparent from-0% via-10% to-100% bg-gradient-to-l'
        }
      />
    </div>
  );
});

const LineChartSeriesHorizontalAxisTick = memo((props) => {
  const {
    id: k,
    item,
    breakdowns,
    openData,
    openMedia,
    showPlaceholder,
    disableToolTip,
    focusedKey,
    setFocusedKey,
    colorScale,
    includeThumbnail,
    adsAccounts,
    countByBreakdown,
    singleColumn
  } = props;

  const focused = focusedKey === k;
  const color = !focusedKey || focused ? colorScale(k) : placeholderColorScale(k);

  return (
    <div
      key={k}
      data-group-id={k}
      className={classNames(
        'flex flex-col flex-1 shrink-0 justify-center items-center truncate pt-2 px-2 rounded transition-all',
        focused ? 'bg-gray-100' : 'hover:bg-gray-100',
        openData ? 'cursor-pointer' : '',
        'min-w-20'
      )}
      onClick={
        showPlaceholder || disableToolTip
          ? undefined
          : openData
            ? () => openData?.(item)
            : undefined
      }
      onMouseEnter={showPlaceholder || disableToolTip ? undefined : () => setFocusedKey(k)}
      onMouseLeave={showPlaceholder || disableToolTip ? undefined : () => setFocusedKey(null)}
    >
      <div
        className={classNames(
          'inline-block relative rounded transition-all',
          { 'border-[2px] border-solid border-${color}': !(singleColumn && !includeThumbnail) },
          `outline outline-${color}`,
          focused ? `outline-2` : 'outline-0',
          { 'w-full': !includeThumbnail }
        )}
      >
        {includeThumbnail && (
          <ChartThumbnail
            alt={`${k} thumbnail`}
            width={36}
            height={36}
            key={`${k}_thumb`}
            loading={showPlaceholder}
            className={classNames('m-px rounded w-9 h-9')}
            src={item?.thumbnailUrl}
            onClick={
              showPlaceholder || disableToolTip
                ? undefined
                : (e) => {
                    e.stopPropagation();
                    openMedia?.(item);
                  }
            }
          />
        )}
      </div>
      {item && (
        <div
          className={classNames(
            'flex flex-col truncate max-w-full pt-1.5 pb-2 gap-y-0.5 items-center',
            includeThumbnail && openData ? 'cursor-pointer' : ''
          )}
          onClick={
            showPlaceholder || disableToolTip
              ? undefined
              : includeThumbnail && openData
                ? () => openData?.(item)
                : undefined
          }
        >
          <Skeleton active={showPlaceholder}>
            <span className='text-gray-700 text-xs truncate text-center font-sans font-medium max-w-full leading-[13.5px]'>
              {normalizeBreakdownTitle({
                adsAccounts,
                keys: breakdowns,
                data: item
              })}
            </span>
          </Skeleton>
          <Skeleton active={showPlaceholder}>
            <span className='text-xs truncate text-center font-sans text-gray-500 max-w-full leading-[13.5px]'>
              {showPlaceholder
                ? '10 ads'
                : getAdBreakdownItemsCountLabel({
                    countAdId:
                      countByBreakdown?.get(buildDataAxisKey(item, breakdowns)) || item.countAdId
                  })}
            </span>
          </Skeleton>
        </div>
      )}
    </div>
  );
});
