import dynamic from 'next/dynamic';
import React from 'react';
import { Image } from '#/packages/ui';
import type { AdCreativeAsset } from '#/src/types/AdCreative';
import { AdCreativeAssetType } from '#/src/types/AdCreative';

const VideoPlayer = dynamic(() => import('./VideoPlayer'));

interface AdCreativeMediaProps {
  width: number;
  asset: AdCreativeAsset;
  onLoad: () => void;
}

export function AdCreativeMedia(props: AdCreativeMediaProps) {
  const { asset, width, onLoad, options } = props;

  if (asset.type === AdCreativeAssetType.VIDEO) {
    if (asset.source) {
      // if source is downloaded, render that
      return (
        <div className={'flex overflow-hidden w-full min-h-[300px]'}>
          <VideoPlayer src={asset.source} onLoad={onLoad} options={options} />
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
          <div style={{ width: `${width}px`, height: `${height}px` }}>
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
      <div style={{ width: `${width}px`, height: `${height}px` }}>
        <Image
          alt={asset.title}
          onLoad={onLoad}
          src={asset.source}
          width={width}
          height={height}
          Loader={null}
        />
      </div>
    );
  }
}
