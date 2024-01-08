'use client';
import React, { useEffect, useState } from 'react';
import { ParentSize } from '@visx/responsive';
import { Skeleton } from '#/packages/ui';
import { useFindMetaAssets } from '#/src/api/datamodel';
import MenuFilter from '#/src/components/filters/MenuFilter';
import { LoadingScreen } from '#/src/components/visualizations/LoadingScreen';
import { FacebookFeed } from '#/src/components/AdCreative/formats/FacebookFeed';
import { Creative } from '#/src/components/AdCreative/formats/Creative';
import { AdFormat } from '#/src/components/AdCreative/enums';
import type { AdCreative, AdCreativeAsset } from '#/src/components/AdCreative/types';
import { AdFormatSelector } from '#/src/components/AdCreative/AdFormatSelector';

interface AdCreativeProps {
  ad?: AdCreative;
  accountId: string;
  format?: AdFormat;
  onAssetChange: (asset: any) => void;
}

export const AdCreativePreview: React.FC<AdCreativeProps> = (props) => {
  const { accountId, ad, onAssetChange } = props;

  const [asset, setAsset] = useState<AdCreativeAsset | undefined>(undefined);
  const [assets, setAssets] = useState<AdCreativeAsset[]>([]);
  const [format, setFormat] = useState<AdFormat>(AdFormat.CREATIVE);
  const [isMediaLoading, setIsMediaLoading] = useState<boolean>(true);

  const { data, isLoading } = useFindMetaAssets({
    adId: ad?.adId,
    accountId
  });

  useEffect(() => {
    setIsMediaLoading(Boolean(asset?.id));
  }, [asset?.id]);

  useEffect(() => {
    if (isLoading) {
      setIsMediaLoading(true);
    }
    if (data) {
      setAssets(data);

      if (data[0] !== asset) {
        setAsset(data[0]);
      }

      if (!data[0]) {
        setIsMediaLoading(false);
      }
    }
  }, [isLoading, data]);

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
            <LoadingScreen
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
            {/*<Skeleton active={isLoading}>*/}
            {/*  <MenuFilter*/}
            {/*    label={'Asset'}*/}
            {/*    buttonProps={{ className: assets?.length ? '' : 'opacity-0' }}*/}
            {/*    value={asset?.id}*/}
            {/*    options={assets.map((a) => ({ label: a.title, value: a.id }))}*/}
            {/*    onChange={(assetId) => {*/}
            {/*      setIsMediaLoading(true);*/}
            {/*      setAsset(assets?.find((v) => v.id == assetId));*/}
            {/*    }}*/}
            {/*  />*/}
            {/*</Skeleton>*/}
          </div>
        </>
      )}
    </ParentSize>
  );
};
