import React from 'react';
import { GALLERY_CARDS_ORIENTATION } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { Skeleton, classNames } from '#/packages/ui';
import waves2Svg from '#/packages/ui/src/illustrations/waves2.svg';
import { AssetTypeBadge } from '#/src/components/AdBreakdown/AssetTypeBadge';
import { ChartThumbnail } from '#/src/components/visualizations/Chart/ChartThumbnail';
import { buildDataAxisKey } from '#/src/components/visualizations/utils';

interface GallerySnippetMediaPreviewProps {
  item: any;
  size: 'xs' | 'sm' | 'md' | 'lg';
  xKeys: string[];
  width: number;
  showPlaceholder: boolean;
  openMedia?: (item: any) => void;
  galleryCardsOrientation?: GALLERY_CARDS_ORIENTATION;
}

export const GallerySnippetMediaPreview: React.FC<GallerySnippetMediaPreviewProps> = ({
  item,
  size,
  xKeys,
  width,
  showPlaceholder,
  openMedia,
  galleryCardsOrientation
}) => {
  const isAccBreakdown = xKeys.some((xKey) =>
    [Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME, Breakdown.PLATFORM].includes(xKey)
  );

  return (
    <div
      className={classNames(
        'bg-neutral-10 relative flex flex-1 flex-grow-0 basis-auto overflow-hidden',
        size === 'xs' && isAccBreakdown && 'bg-transparent'
      )}
      style={
        size === 'md' && !isAccBreakdown
          ? undefined
          : {
              height: `${width}px`
            }
      }
    >
      <div
        className={classNames(
          `absolute inset-0 max-sm:hidden bg-neutral-50`,
          showPlaceholder && 'animate-pulse bg-neutral-100',
          size === 'xs' && isAccBreakdown && 'hidden'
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
      <ChartThumbnail
        alt={`${buildDataAxisKey(item, xKeys)} thumbnail`}
        breakdowns={xKeys}
        lowSrc={item.thumbnailUrl}
        src={
          isAccBreakdown || size === 'xs'
            ? item.thumbnailUrl
            : item.largeThumbnailUrl || item.thumbnailUrl
        }
        size={'xl'}
        thumbnailSize={size}
        loading={showPlaceholder}
        className={'rounded-t w-full h-full z-10'}
        Loader={null}
        fill
        onClick={openMedia ? () => openMedia?.(item) : undefined}
        galleryCardsOrientation={galleryCardsOrientation}
        data-testid={`gallery-snippet-media-preview`}
      />
      {size === 'xs' || isAccBreakdown ? null : (
        <div className={'absolute z-10 bottom-3 left-3 pointer-events-none flex gap-2'}>
          <Skeleton active={showPlaceholder}>
            <AssetTypeBadge assetType={item?.assetType} size={'md'} />
          </Skeleton>
        </div>
      )}
    </div>
  );
};
