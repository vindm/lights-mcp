'use client';
import React, { useEffect, useRef } from 'react';
import videojs, { VideoJsPlayer, VideoJsPlayerOptions } from 'video.js';

import 'video.js/dist/video-js.css';

import { classNames } from '../../utils/classNames';

export interface VideoProps {
  options: VideoJsPlayerOptions;
  onReady?: (player: VideoJsPlayer) => void;
  className?: string;
}

const Video: React.FC<VideoProps> = (props) => {
  const { options, onReady, className } = props;

  const videoRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<VideoJsPlayer>(null);

  useEffect(() => {
    if (!playerRef.current) {
      const videoElement = document.createElement('video-js');

      videoRef.current?.appendChild(videoElement);

      const player = (playerRef.current = videojs(
        videoElement,
        { ...options, bigPlayButton: true },
        () => {
          onReady?.(player);
        }
      ));
    } else {
      const player = playerRef.current;

      player.src(options.sources);
      player.autoplay(options.autoplay);
    }
  }, [options, videoRef]);

  useEffect(() => {
    const player = playerRef.current;

    return () => {
      if (player && !player.isDisposed()) {
        player.dispose();
        playerRef.current = null;
      }
    };
  }, [playerRef]);

  return (
    <div
      data-vjs-player
      className={classNames('object-cover w-full h-full cursor-pointer', className)}
    >
      <div
        ref={videoRef}
        className={
          'object-cover [&>.video-js>.vjs-big-play-button]:w-12 [&>.video-js>.vjs-big-play-button]:h-12 [&>.video-js>.vjs-big-play-button]:m-0 [&>.video-js>.vjs-big-play-button]:rounded-full [&>.video-js>.vjs-big-play-button]:-translate-x-1/2 [&>.video-js>.vjs-big-play-button]:-translate-y-1/2'
        }
      />
    </div>
  );
};

export default Video;
