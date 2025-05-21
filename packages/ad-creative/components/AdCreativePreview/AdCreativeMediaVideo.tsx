import dynamic from 'next/dynamic';
import React from 'react';
import type { AdCreativeVideoAsset } from '#/packages/ad-creative/types/AdCreative';

const VideoPlayer = dynamic(() => import('./VideoPlayer'));

export const AdCreativeMediaVideo: React.FC<{
  asset: AdCreativeVideoAsset;
  onLoad: () => void;
  width: number;
}> = ({ asset, onLoad, width }) => {
  if (asset.source) {
    // if source is downloaded, render that
    return (
      <div className={'flex overflow-hidden w-full min-h-[300px]'}>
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
      const iframeWidth = iframe.getAttribute('width');
      const iframeHeight = iframe.getAttribute('height');
      const height =
        iframeWidth && iframeHeight
          ? (width * parseInt(iframeHeight)) / parseInt(iframeWidth)
          : 500;

      return (
        <div style={{ width: `${width}px`, height: `${height}px` }}>
          <iframe
            allow={iframe.getAttribute('allow') ?? undefined}
            onLoad={onLoad}
            src={iframe.getAttribute('src') ?? undefined}
            allowFullScreen={true}
            height={height}
            width={width}
            title={`video-embed`}
          />
        </div>
      );
    } else {
      return <div>Could not parse iFrame</div>;
    }
  }

  return <div>Video not longer available</div>;
};
