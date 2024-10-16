'use client';
import { ParentSize } from '@visx/responsive';
import React, { useCallback, useState } from 'react';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { LoaderOverlay, Skeleton } from '#/packages/ui';
import type { AdCreative, AdCreativeAsset } from '#/src/types/AdCreative';
import { AdCreativeFormatSelector } from './AdCreativeFormatSelector';
import { Creative } from './formats/Creative';
import { FacebookFeed } from './formats/FacebookFeed';
import { TikTokFeed } from './formats/TikTokFeed';

interface AdCreativeProps {
  ad?: AdCreative;
  asset?: AdCreativeAsset;
  adsAccount: AdsAccount;
  isError?: boolean;
  isLoading: boolean;
  isMediaLoading: boolean;
  setIsMediaLoading: (isLoading: boolean) => void;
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
  const { ad, asset, adsAccount, isLoading, isError, isMediaLoading, setIsMediaLoading } = props;

  const [format, setFormat] = useState<Platform | AdCreativeFormat>(
    AdCreativePreviewComponents[adsAccount?.type] ? adsAccount?.type : AdCreativeFormat.CREATIVE
  );

  const AdCreativePreviewComponent = AdCreativePreviewComponents[format] || Creative;

  const handleAssetLoad = useCallback(() => {
    setIsMediaLoading(false);
  }, []);

  return (
    <ParentSize
      className={
        'flex flex-col items-center justify-center max-w-[420px] gap-y-6 relative pt-4 pb-8'
      }
    >
      {(parent) =>
        isError ? (
          <div className={'flex flex-col items-center justify-center p-8'}>
            Something went wrong...
          </div>
        ) : (
          <>
            <div className={'w-full relative flex flex-1 rounded-lg'}>
              <LoaderOverlay
                size={'md'}
                isInitialLoading={isLoading}
                isLoading={(isLoading || isMediaLoading) && !isError}
                className={'rounded-lg'}
                message={asset ? undefined : 'Loading asset...'}
              />

              <AdCreativePreviewComponent
                ad={ad}
                asset={asset}
                width={parent.width}
                isLoading={isLoading || isMediaLoading}
                onLoad={handleAssetLoad}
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
        )
      }
    </ParentSize>
  );
};
