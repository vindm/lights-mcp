import React from 'react';
import { PhotoIcon } from '@heroicons/react/24/outline';
import { classNames } from '#/src/utils/classNames';
import { Skeleton } from '#/src/components/Skeleton/Skeleton';
import { Image } from '#/src/components/Image';

export const Thumbnail = (props: Partial<HTMLImageElement>) => {
  return (
    <Image
      {...props}
      Loader={() => <Skeleton wFull hFull className={'absolute top-0 left-0'} />}
      Fallback={() => <PhotoIcon width={24} height={24} stroke='#333' strokeWidth={1} />}
      className={classNames('aspect-square', props.className)}
    />
  );
};
