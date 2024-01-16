import React, { useCallback, useMemo } from 'react';
import { Image, Video, VideoProps } from '#/packages/ui';
import type { AdCreativeAsset } from '#/src/components/AdCreative/types';
import { AdCreativeAssetType } from '#/src/components/AdCreative/enums';

interface AdCreativeMediaProps {
  width: number;
  asset: AdCreativeAsset;
  onLoad: () => void;
}

export function AdCreativeMedia(props: AdCreativeMediaProps) {
  const { asset, width, onLoad } = props;

  if (asset.type === AdCreativeAssetType.VIDEO) {
    if (asset.source) {
      // if source is downloaded, render that
      return (
        <div key={asset.id} className={'flex overflow-hidden w-full min-h-[300px]'}>
          <VideoPlayer src={asset.source} onLoad={onLoad} />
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

function VideoPlayer(props: { src: string; onLoad?: () => void }) {
  const { src, onLoad } = props;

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
        ]
      }) as VideoProps['options'],
    [src]
  );

  const handlePlayerReady = useCallback(() => onLoad?.(), [onLoad]);

  return <Video options={videoJsOptions} onReady={handlePlayerReady} />;
}
