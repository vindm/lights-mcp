import React, { useContext } from 'react';
import { Skeleton, truncateText } from '#/packages/ui';
import { AssetTypeBadge } from '#/src/components/AdBreakdown/AssetTypeBadge';
import { getAdBreakdownItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import { MetricsList } from '#/src/components/metrics/MetricsList';
import { Thumbnail } from '#/src/components/Thumbnail';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { useModelFields } from '#/src/hooks/useModelFields';

export const GallerySnippet = (props) => {
  const {
    item,
    xKey,
    includeThumbnail,
    showPlaceholder,
    selectedColumns,
    colorScale,
    openMedia,
    openData
  } = props;

  const { currency, adsAccountId } = useContext(ChartContext);
  const { modelFieldsMap } = useModelFields(adsAccountId);

  return (
    <div className={'rounded border border-neutral-2 hover:bg-gray-100'}>
      {includeThumbnail ? (
        <div className={'bg-gray-50 relative'}>
          <Thumbnail
            lowSrc={item.thumbnailUrl}
            src={item.largeThumbnailUrl}
            loading={showPlaceholder}
            alt={item.thumbnailUrl}
            className={'rounded-t w-full h-full'}
            Loader={null}
            style={{ objectFit: 'cover' }}
            fill
            onClick={() => openMedia?.(item)}
          />
          <div className={'absolute bottom-3 left-3'}>
            <Skeleton active={showPlaceholder}>
              <AssetTypeBadge assetType={item?.assetType} />
            </Skeleton>
          </div>
        </div>
      ) : (
        <div
          className={
            'bg-gray-50 flex flex-col flex-1 aspect-square items-center justify-center p-4 cursor-pointer gap-y-1'
          }
          onClick={() => openData?.(item)}
        >
          <Skeleton active={showPlaceholder} width={'75%'}>
            <p className={'font-medium text-sm text-gray-900 text-center break-all max-w-full'}>
              {truncateText(item[xKey] || 'None', 144)}
            </p>
          </Skeleton>
          {includeThumbnail ? null : (
            <Skeleton active={showPlaceholder}>
              <span className='text-xs truncate text-center font-sans font-medium text-gray-500 max-w-full'>
                {showPlaceholder ? '10 ads' : getAdBreakdownItemsCountLabel(item)}
              </span>
            </Skeleton>
          )}
        </div>
      )}
      <div
        className={'flex flex-col pt-4 pb-3 px-4 gap-y-2 text-sm cursor-pointer'}
        onClick={() => openData?.(item)}
      >
        {includeThumbnail ? (
          <div className={'flex items-center justify-between truncate'}>
            <Skeleton active={showPlaceholder} width={'75%'}>
              <h3 className={'truncate text-sm font-semibold'}>{item[xKey]}</h3>
            </Skeleton>
            <Skeleton active={showPlaceholder}>
              <span className='text-xs text-center font-sans font-medium text-gray-500 max-w-full'>
                {showPlaceholder ? (
                  '10 ads'
                ) : item.countAdId > 1 ? (
                  <span className={'ml-2'}>{getAdBreakdownItemsCountLabel(item)}</span>
                ) : (
                  ''
                )}
              </span>
            </Skeleton>
          </div>
        ) : null}
        <MetricsList
          size={'xs'}
          loading={showPlaceholder}
          items={selectedColumns.map((key: string) => ({ key, value: item[key] }))}
          currency={currency}
          modelFieldsMap={modelFieldsMap}
          colorScale={colorScale}
        />
      </div>
    </div>
  );
};
