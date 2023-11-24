import React, { useState } from 'react';
import { PhotoIcon } from '@heroicons/react/24/outline';
import { classNames } from '#/src/utils/classNames';

export const Thumbnail = (props: Partial<HTMLImageElement>) => {
  const { className, ...rest } = props;

  const [failed, setFailed] = useState(false);

  return (
    <div className={classNames('inline-block flex items-center justify-center', className)}>
      {failed ? (
        <PhotoIcon width={24} height={24} stroke='#333' strokeWidth={1} />
      ) : (
        <img
          alt={'Ad image'}
          {...rest}
          className='max-w-none rounded-md'
          onError={() => {
            setFailed(true);
          }}
        />
      )}
    </div>
  );
};
