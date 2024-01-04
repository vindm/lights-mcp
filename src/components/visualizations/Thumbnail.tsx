import React from 'react';
import { PhotoIcon } from '@heroicons/react/24/outline';
import { Skeleton } from '#/src/components/Skeleton/Skeleton';
import { Image } from '#/src/components/Image';
import classNames from '#/src/utils/classNames';
import { ImageProps } from 'next/image';

export const Thumbnail = (props: ImageProps & { onClick?: () => void }) => {
  return (
    <Image
      {...props}
      Loader={() => <Skeleton wFull hFull className={'absolute top-0 left-0'} />}
      Fallback={() => <PhotoIcon width={24} height={24} stroke='#333' strokeWidth={1} />}
      className={classNames('aspect-square', props.className, {
        'hover:opacity-80 cursor-zoom-in transition': Boolean(props.onClick)
      })}
    />
  );
};
