import dynamic from 'next/dynamic';
import React from 'react';

export const VideoLazy = dynamic(() => import('./Video'), {
  loading: () => <p>Loading...</p>
});

export const Video = (props) => {
  return <VideoLazy {...props} />;
};
