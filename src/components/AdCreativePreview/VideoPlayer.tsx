import React, { useCallback, useMemo } from 'react';
import { Video, VideoProps } from '#/packages/ui';

export default function VideoPlayer(props: { src: string; onLoad?: () => void }) {
  const { src, onLoad, options } = props;

  const videoJsOptions = useMemo(
    () =>
      ({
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
      }) as VideoProps['options'],
    [src]
  );

  const handlePlayerReady = useCallback(() => onLoad?.(), [onLoad]);

  return <Video options={videoJsOptions} onReady={handlePlayerReady} />;
}
