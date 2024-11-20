import React from 'react';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { Skeleton } from '#/packages/ui';
import { AssetTypeBadge } from '#/src/components/AdBreakdown/AssetTypeBadge';
import { Thumbnail } from '#/src/components/Thumbnail';
import { ChartThumbnail } from '#/src/components/visualizations/Chart/ChartThumbnail';

export const GallerySnippetMediaPreview = (props) => {
  const { item, size, xKey, width, showPlaceholder, openMedia } = props;
  const isAccBreakdown = [
    Breakdown.AD_ACCOUNT_ID,
    Breakdown.AD_ACCOUNT_NAME,
    Breakdown.PLATFORM
  ].includes(xKey);

  return (
    <div
      className={'bg-gray-50 relative flex flex-1 flex-grow-0 basis-auto overflow-hidden'}
      style={
        size === 'md' && !isAccBreakdown
          ? undefined
          : {
              height: `${width}px`
            }
      }
    >
      <ChartThumbnail
        alt={`${xKey} thumbnail`}
        breakdown={xKey}
        lowSrc={item.thumbnailUrl}
        src={isAccBreakdown || size === 'xs' ? item.thumbnailUrl : item.largeThumbnailUrl}
        size={'xl'}
        loading={showPlaceholder}
        className={'rounded-t w-full h-full'}
        Loader={null}
        fill
        onClick={openMedia ? () => openMedia?.(item) : undefined}
      />
      {size === 'xs' || isAccBreakdown ? null : (
        <div className={'absolute bottom-3 left-3'}>
          <Skeleton active={showPlaceholder}>
            <AssetTypeBadge assetType={item?.assetType} size={'md'} />
          </Skeleton>
        </div>
      )}
    </div>
  );
};
