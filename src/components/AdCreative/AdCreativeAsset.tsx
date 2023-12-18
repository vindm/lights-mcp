import React, { useRef } from 'react';
import VideoJS from '#/src/components/VideoJS';
import { Image } from '#/src/components/Image';

declare const videojs: any;

interface AdCreativeAssetProps {
  width: number;
  asset: {
    id: string;
    type: string;
    source: string;
    embedHtml?: string;
    width: number;
    height: number;
    imageWidth?: string;
    imageHeight?: string;
  };
  onLoad: () => void;
}

export function AdCreativeAsset(props: AdCreativeAssetProps) {
  const { asset, width, onLoad } = props;

  if (asset.type == 'VIDEO') {
    if (asset.source) {
      // if source is downloaded, render that
      return (
        <div className={'flex overflow-hidden w-full'}>
          <VideoPlayer {...props} />
        </div>
      );
    }

    if (asset.embedHtml) {
      // bet that the embeded video is ready
      const parser = new DOMParser();
      const doc = parser.parseFromString(asset.embedHtml, 'text/html');
      const iframe = doc.querySelector('iframe');
      if (iframe) {
        const iframeWidth = iframe.getAttribute('width')!;
        const iframeHeight = iframe.getAttribute('height')!;
        const height = (width * parseInt(iframeHeight)) / parseInt(iframeWidth);

        return (
          <div key={asset.id} style={{ width: `${width}px`, height: `${height}px` }}>
            <iframe
              allow={iframe.getAttribute('allow') || undefined}
              onLoad={onLoad}
              src={iframe.getAttribute('src') || undefined}
              allowFullScreen={true}
              height={height}
              width={width}
            />
          </div>
        );
      } else {
        return <div>Could not parse iframe</div>;
      }
    }

    return <div>Video not longer available</div>;
  } else {
    const ratio = parseInt(asset.imageHeight || '0') / parseInt(asset.imageWidth || '1');
    const height = width * ratio;

    return (
      <div key={asset.id} style={{ width: `${width}px`, height: `${height}px` }}>
        <Image onLoad={onLoad} src={asset.source} width={width} height={height} Loader={null} />
      </div>
    );
  }
}

function VideoPlayer(props: AdCreativeAssetProps) {
  const asset = props.asset;
  const playerRef = useRef(null);

  const videoJsOptions = {
    autoplay: true,
    controls: true,
    responsive: true,
    fluid: true,
    sources: [
      {
        src: asset.source,
        type: 'video/mp4'
      }
    ]
  };

  const handlePlayerReady = (player: any) => {
    playerRef.current = player;

    // You can handle player events here, for example:
    player.on('waiting', () => {
      videojs.log('player is waiting');
    });

    player.on('dispose', () => {
      videojs.log('player will dispose');
    });

    props.onLoad();
  };

  return <VideoJS options={videoJsOptions} onReady={handlePlayerReady} />;
}
