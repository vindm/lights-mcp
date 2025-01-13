'use client';
import { ShareIcon } from '@heroicons/react/24/outline';
import { ParentSize } from '@visx/responsive';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Button, LoaderOverlay, Skeleton } from '#/packages/ui';
import { copyToClipboard } from '#/packages/ui/src/hooks/useCopyToClipboard/useCopyToClipboard';
import { useGeneratePublicAdPreviewMutation } from '#/src/components/AdCreative/useAdPreviewCreateMutation';
import type { AdCreative, AdCreativeAsset } from '#/src/types/AdCreative';
import { AdCreativeFormatSelector } from './AdCreativeFormatSelector';
import { Creative } from './formats/Creative';
import { FacebookFeed } from './formats/FacebookFeed';
import { LinkedInFeed } from './formats/LinkedInFeed';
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

export const AdCreativePreviewComponents = {
  [Platform.META]: FacebookFeed,
  [Platform.TIKTOK]: TikTokFeed,
  TIKTOK: TikTokFeed,
  [Platform.LINKEDIN]: LinkedInFeed,
  [Platform.YOUTUBE]: undefined,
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
    adsAccountName,
    hideFormatSelector = false
  } = props;

  useEffect(() => {
    setFormat(AdCreativePreviewComponents[platform] ? platform : AdCreativeFormat.CREATIVE);
  }, [platform]);

  const AdCreativePreviewComponent = AdCreativePreviewComponents[format] || Creative;

  const handleAssetLoad = useCallback(() => {
    setIsMediaLoading(false);
  }, []);

  const asset = useMemo(
    () =>
      format === Platform.META
        ? assets?.reduce((minHeight, asset) => {
            let height = asset.imageHeight;
            if (!height) {
              const rx = /height="(.*?)"/im.exec(asset.embedHtml);
              height = rx?.[1];
            }

            return !minHeight || minHeight?.[1] > height ? [asset, height] : minHeight;
          }, null)?.[0] || assets?.[0]
        : assets?.[0],
    [format, assets]
  );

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
              message={asset ? undefined : 'Loading asset...'}
            />

            <AdCreativePreviewComponent
              ad={ad}
              asset={asset}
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
