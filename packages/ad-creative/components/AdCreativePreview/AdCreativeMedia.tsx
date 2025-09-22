import { useFlag } from '@unleash/nextjs';
import React from 'react';
import type { AdCreativeAsset } from '#/packages/ad-creative/types/AdCreative';
import { AdCreativeAssetType } from '#/packages/ad-creative/types/AdCreative';
import { Image } from '#/packages/ui';
import { AdCreativeMediaVideo } from './AdCreativeMediaVideo';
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
      })
    ).some((value) => value)
  ) {
    return <AdCreativeUnknown asset={asset} onLoad={onLoad} width={width} />;
  }

  if (asset.type === AdCreativeAssetType.VIDEO) {
    return <AdCreativeMediaVideo asset={asset} onLoad={onLoad} width={width} />;
  } else {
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
  }
};
