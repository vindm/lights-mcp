import React, { useState } from 'react';
import { PhotoIcon } from '@heroicons/react/24/outline';
import { classNames } from '#/src/utils/classNames';
import Loader from '#/src/components/Loader';

export const Thumbnail = (props: Partial<HTMLImageElement>) => {
  const { className, ...rest } = props;

  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);

  return (
    <div
      className={classNames(
        'relative rounded inline-block flex items-center justify-center',
        className
      )}
    >
      {failed ? (
        <PhotoIcon width={24} height={24} stroke='#333' strokeWidth={1} />
      ) : (
        <>
          {loading ? (
            <Loader className={'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'} />
          ) : null}
          <img
            alt={'Ad image'}
            {...rest}
            className='max-w-none rounded object-cover'
            onLoad={() => {
              setLoading(false);
            }}
            onError={() => {
              setFailed(true);
            }}
          />
        </>
      )}
    </div>
  );
};
