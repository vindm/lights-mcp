'use client';
import { ParentSize } from '@visx/responsive';
import React, { useCallback, useEffect } from 'react';
import type { AdCreative, AdCreativeAsset } from '#/packages/ad-creative/types/AdCreative';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { LoaderOverlay } from '#/packages/ui';
import { Creative } from './formats/Creative';
import { FacebookFeed } from './formats/FacebookFeed';
import { LinkedInFeed } from './formats/LinkedInFeed';
import { TikTokFeed } from './formats/TikTokFeed';

interface AdCreativeProps {
  ad?: AdCreative;
  assets?: AdCreativeAsset[];
  isError?: boolean;
  isLoading: boolean;
  isMediaLoading: boolean;
  setIsMediaLoading: (isLoading: boolean) => void;
  platform: Platform;
  format: AdCreativeFormat;
  setFormat: (format: AdCreativeFormat) => void;
  adsAccountName: AdsAccount['adsAccountName'];
}

export enum AdCreativeFormat {
  CREATIVE = 'CREATIVE'
}

export const AdCreativePreviewComponents = {
  [Platform.META]: FacebookFeed,
  [Platform.TIKTOK]: TikTokFeed,
  TIKTOK: TikTokFeed,
  [Platform.LINKEDIN]: LinkedInFeed,
  [Platform.GOOGLE_ADS]: undefined,
  [Platform.ALL]: undefined,
  [AdCreativeFormat.CREATIVE]: Creative
};

export const AdCreativePreview: React.FC<AdCreativeProps> = (props) => {
  const {
    ad,
    assets,
    isLoading,
    isError,
    isMediaLoading,
    setIsMediaLoading,
    platform,
    format,
    setFormat,
    adsAccountName
  } = props;

  useEffect(() => {
    setFormat(
      AdCreativePreviewComponents[platform as keyof typeof AdCreativePreviewComponents]
        ? platform
        : AdCreativeFormat.CREATIVE
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [platform]);

  const AdCreativePreviewComponent =
    assets?.[0]?.permalinkUrl && !assets?.[0]?.source
      ? Creative
      : AdCreativePreviewComponents[format] || Creative;

  const handleAssetLoad = useCallback(() => {
    setIsMediaLoading(false);
  }, []);

  return (
    <ParentSize className={'flex flex-col items-center justify-center max-w-[420px] relative py-8'}>
      {(parent) =>
        isError ? (
          <div className={'flex flex-col items-center justify-center p-8'}>
            Something went wrong...
          </div>
        ) : (
          <div className={'w-full relative flex flex-1 rounded-lg'}>
            <LoaderOverlay
              size={'md'}
              isInitialLoading={isLoading}
              isLoading={(isLoading || isMediaLoading) && !isError}
              className={'rounded-lg'}
              message={assets ? undefined : 'Loading asset...'}
            />

            <AdCreativePreviewComponent
              ad={ad}
              assets={assets}
              width={parent.width}
              isLoading={isLoading || isMediaLoading}
              onLoad={handleAssetLoad}
              adsAccountName={adsAccountName}
            />
          </div>
        )
      }
    </ParentSize>
  );
};
