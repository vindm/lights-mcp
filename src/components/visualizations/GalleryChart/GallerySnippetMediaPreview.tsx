import React from 'react';
import { Skeleton } from '#/packages/ui';
import { AssetTypeBadge } from '#/src/components/AdBreakdown/AssetTypeBadge';
import { Thumbnail } from '#/src/components/Thumbnail';

export const GallerySnippetMediaPreview = (props) => {
  const { item, size, xKey, width, showPlaceholder, openMedia } = props;

  return (
    <div
      className={'bg-gray-50 relative flex flex-1 flex-grow-0 basis-auto overflow-hidden'}
      style={
        size === 'md'
          ? undefined
          : {
              height: `${width}px`
            }
      }
    >
      <Thumbnail
        alt={`${xKey} thumbnail`}
        lowSrc={item.thumbnailUrl}
        src={size === 'xs' ? item.thumbnailUrl : item.largeThumbnailUrl}
        loading={showPlaceholder}
        className={'rounded-t w-full h-full'}
        Loader={null}
        fill
        onClick={openMedia ? () => openMedia?.(item) : undefined}
      />
      {size === 'xs' ? null : (
        <div className={'absolute bottom-3 left-3'}>
          <Skeleton active={showPlaceholder}>
            <AssetTypeBadge assetType={item?.assetType} size={'md'} />
          </Skeleton>
        </div>
      )}
    </div>
  );
};
