import React from 'react';
import { Image } from '#/packages/ui';
import type { AdCreativeAsset } from '#/src/types/AdCreative';
import { AdCreativeAssetType } from '#/src/types/AdCreative';
import { AdCreativeMediaVideo } from './AdCreativeMediaVideo';
import { AdCreativeUnknown } from './AdCreativeUnknown';

interface AdCreativeMediaProps {
  width: number;
  asset: AdCreativeAsset;
  onLoad: () => void;
}

export const AdCreativeMedia: React.FC<AdCreativeMediaProps> = ({ asset, width, onLoad }) => {
  console.log({ asset });

  if (asset.type === AdCreativeAssetType.VIDEO) {
    return <AdCreativeMediaVideo asset={asset} onLoad={onLoad} width={width} />;
  } else if (asset.permalinkUrl) {
    return <AdCreativeUnknown asset={asset} onLoad={onLoad} width={width} />;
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
