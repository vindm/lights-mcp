import { PhotoIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { Image, ImageProps, Skeleton, classNames } from '#/packages/ui';
import { GALLERY_CARDS_ORIENTATION } from '../../packages/model/types/AdBreakdownChartSettingsModel';

export interface ThumbnailProps extends ImageProps {
  galleryCardsOrientation?: GALLERY_CARDS_ORIENTATION;
}

export const Thumbnail: React.FC<ThumbnailProps> = ({
  galleryCardsOrientation,
  className,
  onClick,
  ...rest
}) => (
  <Image
    Loader={() => <Skeleton wFull hFull className={'absolute top-0 left-0'} />}
    Fallback={() => (
      <PhotoIcon width={24} height={24} className={'stroke-gray-500 min-w-12'} strokeWidth={1} />
    )}
    onClick={onClick}
    className={classNames(
      'aspect-square bg-gray-100/50',
      className,
      galleryCardsOrientation === GALLERY_CARDS_ORIENTATION.PORTRAIT && 'aspect-[9/16]',
      {
        'hover:opacity-80 cursor-zoom-in transition': Boolean(onClick)
      }
    )}
    {...rest}
  />
);
