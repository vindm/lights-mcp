import React from 'react';
import { Skeleton, classNames } from '#/packages/ui';
import waves2Svg from '#/packages/ui/src/illustrations/waves2.svg';
import { AssetTypeBadge } from './AssetTypeBadge';
import { Thumbnail as ThumbnailComponent } from '../../common/components/Thumbnail';
import { ChartSize } from '../../common/types';
import { useGalleryContext } from '../hooks/useGalleryContext';
import { GallerySnippetMediaPreviewProps } from '../types';

export const GallerySnippetMediaPreview: React.FC<GallerySnippetMediaPreviewProps> = ({
  item,
  onClick
}) => {
  const {
    galleryCardsOrientation,
    showPlaceholder,
    size,
    Thumbnail = ThumbnailComponent
  } = useGalleryContext();

  return (
    <div
      className={classNames(
        'bg-neutral-10 relative flex flex-1 flex-grow-0 basis-auto overflow-hidden cursor-zoom-in',
        size === ChartSize.XS && 'bg-transparent'
      )}
      onClick={onClick ? () => onClick?.(item) : undefined}
    >
      <div
        className={classNames(
          `absolute inset-0 max-sm:hidden bg-neutral-50`,
          showPlaceholder && 'animate-pulse bg-neutral-100',
          size === ChartSize.XS && 'hidden'
        )}
        style={{
          WebkitMaskImage: `url(${waves2Svg.src})`,
          maskImage: `url(${waves2Svg.src})`,
          WebkitMaskSize: 'cover',
          maskSize: 'cover',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
          WebkitMaskRepeat: 'repeat-y',
          maskRepeat: 'repeat-y'
        }}
      />
      <Thumbnail
        alt={item.title}
        lowSrc={item.thumbnailUrl}
        src={size === ChartSize.XS ? item.thumbnailUrl : item.largeThumbnailUrl}
        loading={showPlaceholder}
        className={'rounded-t w-full h-full z-10'}
        Loader={null}
        fill
        galleryCardsOrientation={galleryCardsOrientation}
        data-testid={`gallery-snippet-media-preview`}
      />
      {size === ChartSize.XS || size === ChartSize.BASE_COMPACT ? null : (
        <div className={'absolute z-10 bottom-3 left-3 pointer-events-none flex gap-2'}>
          <Skeleton active={showPlaceholder}>
            <AssetTypeBadge assetType={item?.assetType} />
          </Skeleton>
        </div>
      )}
    </div>
  );
};
