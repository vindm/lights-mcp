'use client';
import React, { useState } from 'react';
import { ParentSize } from '@visx/responsive';
import { LoaderOverlay, Skeleton } from '#/packages/ui';
import type { AdCreative, AdCreativeAsset } from '#/src/types/AdCreative';
import { AdFormat } from './types';
import { useAdCreativePreview } from './useAdCreativePreview';
import { AdCreativeFormatSelector } from './AdCreativeFormatSelector';
import { FacebookFeed } from './formats/FacebookFeed';
import { Creative } from './formats/Creative';

interface AdCreativeProps {
  ad?: AdCreative;
  assets: AdCreativeAsset[];
  isLoading: boolean;
  onAssetChange: (asset: AdCreativeAsset) => void;
}

export const AdCreativePreview: React.FC<AdCreativeProps> = (props) => {
  const { ad, assets, isLoading, onAssetChange } = props;

  const [format, setFormat] = useState<AdFormat>(AdFormat.META_FEED);

  const { asset, isMediaLoading, setIsMediaLoading } = useAdCreativePreview({
    assets,
    isLoading,
    onAssetChange
  });

  return (
    <ParentSize
      className={'flex flex-col items-center justify-center max-w-[420px] gap-y-6 p-6 relative'}
    >
      {(parent) => (
        <>
          <div className={'w-full relative flex flex-1 rounded-lg'}>
            <LoaderOverlay
              size={'medium'}
              isInitialLoading={isLoading}
              isLoading={isLoading || isMediaLoading}
              className={'rounded-lg'}
            />

            {format === AdFormat.META_FEED ? (
              <FacebookFeed
                ad={ad}
                asset={isLoading ? undefined : asset}
                width={parent.width}
                isLoading={isLoading || isMediaLoading}
                onLoad={() => setIsMediaLoading(false)}
              />
            ) : format === AdFormat.CREATIVE ? (
              <Creative
                asset={isLoading ? undefined : asset}
                width={parent.width}
                isLoading={isLoading || isMediaLoading}
                onLoad={() => setIsMediaLoading(false)}
              />
            ) : null}
          </div>

          <div className={'flex gap-x-2 max-w-full truncate'}>
            <Skeleton active={isLoading}>
              <AdCreativeFormatSelector format={format} setFormat={setFormat} />
            </Skeleton>
          </div>
        </>
      )}
    </ParentSize>
  );
};
