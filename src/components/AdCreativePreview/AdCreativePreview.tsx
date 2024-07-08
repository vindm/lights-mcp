'use client';
import { ParentSize } from '@visx/responsive';
import React, { useState } from 'react';
import { LoaderOverlay, Skeleton } from '#/packages/ui';
import { Platform } from '#/src/constants/Platform';
import type { AdCreative, AdCreativeAsset } from '#/src/types/AdCreative';
import { AdCreativeFormatSelector } from './AdCreativeFormatSelector';
import { Creative } from './formats/Creative';
import { FacebookFeed } from './formats/FacebookFeed';
import { AdFormat } from './types';
import { useAdCreativePreview } from './useAdCreativePreview';

interface AdCreativeProps {
  ad?: AdCreative;
  assets: AdCreativeAsset[];
  isLoading: boolean;
  onAssetChange: (asset: AdCreativeAsset) => void;
  platform: Platform;
  isError?: boolean;
}

export const AdCreativePreview: React.FC<AdCreativeProps> = (props) => {
  const { ad, assets, isLoading, isError, onAssetChange, platform } = props;

  // TODO: Temporary solution, ASAP create previews for other platforms
  const isMeta = platform === Platform.META;

  const [format, setFormat] = useState<AdFormat>(isMeta ? AdFormat.META_FEED : AdFormat.CREATIVE);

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
              isLoading={(isLoading || (assets?.length && isMediaLoading)) && !isError}
              className={'rounded-lg'}
            />

            {format === AdFormat.META_FEED ? (
              <FacebookFeed
                ad={ad}
                asset={isLoading ? undefined : asset}
                width={parent.width}
                isError={isError}
                isLoading={isLoading || (assets?.length && isMediaLoading)}
                onLoad={() => setIsMediaLoading(false)}
              />
            ) : format === AdFormat.CREATIVE ? (
              <Creative
                asset={isLoading ? undefined : asset}
                width={parent.width}
                isError={isError}
                isLoading={isLoading || (assets?.length && isMediaLoading)}
                onLoad={() => setIsMediaLoading(false)}
              />
            ) : null}
          </div>

          {isMeta && (
            <div className={'flex gap-x-2 max-w-full truncate'}>
              <Skeleton active={isLoading}>
                <AdCreativeFormatSelector format={format} setFormat={setFormat} />
              </Skeleton>
            </div>
          )}
        </>
      )}
    </ParentSize>
  );
};
