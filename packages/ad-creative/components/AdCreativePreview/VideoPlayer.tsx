import React, { useCallback, useMemo } from 'react';
import { VideoLazy } from '#/packages/ui';

export default function VideoPlayer(props: { src: string; onLoad?: () => void }) {
  const { src, onLoad, options } = props;

  const videoJsOptions = useMemo(
    () => ({
      autoplay: false,
      controls: true,
      fluid: true,
      responsive: true,
      sources: [
        {
          src,
          type: 'video/mp4'
        }
      ],
      ...options
    }),
    [src]
  );

  const handlePlayerReady = useCallback(() => onLoad?.(), [onLoad]);

  return <VideoLazy options={videoJsOptions} onReady={handlePlayerReady} />;
}
