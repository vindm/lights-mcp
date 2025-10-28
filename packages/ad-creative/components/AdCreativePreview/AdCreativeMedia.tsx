import { useFlag } from '@unleash/nextjs';
import dynamic from 'next/dynamic';
import React from 'react';
import type { AdCreativeAsset } from '#/packages/ad-creative/types/AdCreative';
import { AdCreativeAssetType } from '#/packages/ad-creative/types/AdCreative';
import { Image } from '#/packages/ui';
import { AdCreativeMediaVideo } from './AdCreativeMediaVideo';
const AdCreativeMediaDocument = dynamic(() => import('./AdCreativeMediaDocument'), { ssr: false });
import { AdCreativeUnknown } from './AdCreativeUnknown';
import { detectPlatformByPermalinkUrl } from '../../utils/detectPlatformByPermalinkUrl';

interface AdCreativeMediaProps {
  width: number;
  asset: AdCreativeAsset;
  onLoad: () => void;
}

export const AdCreativeMedia: React.FC<AdCreativeMediaProps> = ({ asset, width, onLoad }) => {
  const showIframeAlways = useFlag('superads.ad-creative.show-iframe-always');

  if (
    (asset?.permalinkUrl ? showIframeAlways : true) &&
    Object.values(
      detectPlatformByPermalinkUrl({
        permalinkUrl: asset?.permalinkUrl,
        embedHtml: asset?.embedHtml
      }) && !asset.source
    ).some((value) => value)
  ) {
    return <AdCreativeUnknown asset={asset} onLoad={onLoad} width={width} />;
  }

  if (asset.type === AdCreativeAssetType.VIDEO) {
    return <AdCreativeMediaVideo asset={asset} onLoad={onLoad} width={width} />;
  } else if (asset.type === AdCreativeAssetType.DOCUMENT) {
    return (
      <AdCreativeMediaDocument // lazy-loaded, client-only
        asset={asset as any}
        width={width}
        onLoad={onLoad}
      />
    );
  } else if (asset.type == AdCreativeAssetType.IMAGE && asset.source) {
    const ratio =
      asset.imageHeight && asset.imageWidth
        ? parseInt(asset.imageHeight || '1') / parseInt(asset.imageWidth || '1')
        : 1;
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
  } else {
    return <AdCreativeUnknown asset={asset} onLoad={onLoad} width={width} />;
  }
};
