import { PhotoIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { Image, ImageProps, Skeleton, classNames } from '#/packages/ui';

export const Thumbnail = (props: ImageProps & { onClick?: (e: React.SyntheticEvent) => void }) => {
  return (
    <Image
      Loader={() => <Skeleton wFull hFull className={'absolute top-0 left-0'} />}
      Fallback={() => (
        <PhotoIcon width={24} height={24} className={'stroke-gray-500'} strokeWidth={1} />
      )}
      {...props}
      className={classNames('aspect-square bg-gray-100/50', props.className, {
        'hover:opacity-80 cursor-zoom-in transition': Boolean(props.onClick)
      })}
    />
  );
};
