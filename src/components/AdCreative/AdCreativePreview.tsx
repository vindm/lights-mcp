'use client';
import React, { useEffect, useState } from 'react';
import { ParentSize } from '@visx/responsive';
import { LoaderOverlay, Skeleton } from '#/packages/ui';
import { FacebookFeed } from '#/src/components/AdCreative/formats/FacebookFeed';
import { Creative } from '#/src/components/AdCreative/formats/Creative';
import { AdFormat } from '#/src/components/AdCreative/enums';
import { AdFormatSelector } from '#/src/components/AdCreative/AdFormatSelector';
import type { AdCreative, AdCreativeAsset } from '#/src/components/AdCreative/types';

interface AdCreativeProps {
  ad?: AdCreative;
  assets: AdCreativeAsset[];
  isLoading: boolean;
  format?: AdFormat;
  onAssetChange: (asset: any) => void;
}

export const AdCreativePreview: React.FC<AdCreativeProps> = (props) => {
  const { ad, assets, isLoading, onAssetChange } = props;

  const [asset, setAsset] = useState<AdCreativeAsset | undefined>(undefined);
  const [format, setFormat] = useState<AdFormat>(AdFormat.CREATIVE);
  const [isMediaLoading, setIsMediaLoading] = useState<boolean>(true);

  useEffect(() => {
    setIsMediaLoading(Boolean(asset?.id));
  }, [asset?.id]);

  useEffect(() => {
    if (isLoading) {
      setIsMediaLoading(true);
    }
    if (assets) {
      if (assets[0] !== asset) {
        setAsset(assets[0]);
      }

      if (!assets[0]) {
        setIsMediaLoading(false);
      }
    }
  }, [isLoading, assets]);

  useEffect(() => {
    onAssetChange(asset);
  }, [asset]);

  return (
    <ParentSize
      className={'flex flex-col items-center justify-center max-w-[420px] gap-y-6 p-6 relative'}
    >
      {(parent) => (
        <>
          <div className={'w-full relative flex flex-1 rounded-lg'}>
            <LoaderOverlay
              size={'medium'}
              isLoading={isLoading || isMediaLoading}
              className={'rounded-lg'}
            />

            {format === AdFormat.META_FEED ? (
              <FacebookFeed
                ad={ad}
                asset={asset}
                width={parent.width}
                isLoading={isLoading || isMediaLoading}
                onLoad={() => setIsMediaLoading(false)}
              />
            ) : format === AdFormat.CREATIVE ? (
              <Creative
                asset={asset}
                width={parent.width}
                isLoading={isLoading || isMediaLoading}
                onLoad={() => setIsMediaLoading(false)}
              />
            ) : null}
          </div>

          <div className={'flex gap-x-2 max-w-full truncate'}>
            <Skeleton active={isLoading}>
              <AdFormatSelector format={format} setFormat={setFormat} />
            </Skeleton>
          </div>
        </>
      )}
    </ParentSize>
  );
};
