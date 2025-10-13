import dynamic from 'next/dynamic';
import React from 'react';
import { Spinner } from '#/packages/ui';

export const VideoLazy = dynamic(() => import('./Video'), {
  loading: () => (
    <div className='flex items-center justify-center w-full h-full py-6'>
      <Spinner />
    </div>
  )
});

export const Video = (props) => {
  return <VideoLazy {...props} />;
};
