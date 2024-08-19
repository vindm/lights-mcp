'use client';
import { ParentSize } from '@visx/responsive';
import React, { useState } from 'react';
import { LoaderOverlay, Skeleton } from '#/packages/ui';
import { Platform } from '#/src/constants/Platform';
import type { AdCreative, AdCreativeAsset } from '#/src/types/AdCreative';
import { AdsAccount } from '#/src/types/AdsAccount';
import { AdCreativeFormatSelector } from './AdCreativeFormatSelector';
import { Creative } from './formats/Creative';
import { FacebookFeed } from './formats/FacebookFeed';
import { TikTokFeed } from './formats/TikTokFeed';
import { useAdCreativePreview } from './useAdCreativePreview';

interface AdCreativeProps {
  ad?: AdCreative;
  assets: AdCreativeAsset[];
  isLoading: boolean;
  onAssetChange: (asset: AdCreativeAsset) => void;
  adsAccount: AdsAccount;
  isError?: boolean;
}

export enum AdCreativeFormat {
  CREATIVE = 'CREATIVE'
}

const AdCreativePreviewComponents = {
  [Platform.META]: FacebookFeed,
  [Platform.TIKTOK]: TikTokFeed,
  [Platform.LINKEDIN]: undefined,
  [Platform.YOUTUBE]: undefined,
  [Platform.ALL]: undefined,
  [AdCreativeFormat.CREATIVE]: Creative
};

export const AdCreativePreview: React.FC<AdCreativeProps> = (props) => {
  const { ad, assets, isLoading, isError, onAssetChange, adsAccount } = props;

  const [format, setFormat] = useState<Platform | AdCreativeFormat>(
    AdCreativePreviewComponents[adsAccount?.type] ? adsAccount?.type : AdCreativeFormat.CREATIVE
  );

  const { asset, isMediaLoading, setIsMediaLoading } = useAdCreativePreview({
    assets,
    isLoading,
    onAssetChange
  });

  const AdCreativePreviewComponent = AdCreativePreviewComponents[format] || Creative;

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
              isLoading={(isLoading || (Boolean(assets?.length) && isMediaLoading)) && !isError}
              className={'rounded-lg'}
            />

            <AdCreativePreviewComponent
              ad={ad}
              asset={isLoading ? undefined : asset}
              width={parent.width}
              isLoading={isLoading || (Boolean(assets?.length) && isMediaLoading)}
              onLoad={() => setIsMediaLoading(false)}
              adsAccount={adsAccount}
            />
          </div>

          {AdCreativePreviewComponents[adsAccount?.type] ? (
            <div className={'flex gap-x-2 max-w-full truncate'}>
              <Skeleton active={isLoading}>
                <AdCreativeFormatSelector
                  format={format}
                  setFormat={setFormat}
                  platform={adsAccount?.type}
                />
              </Skeleton>
            </div>
          ) : null}
        </>
      )}
    </ParentSize>
  );
};
