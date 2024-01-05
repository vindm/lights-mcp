'use client';
import React, { useEffect, useState } from 'react';
import { ParentSize } from '@visx/responsive';
import { useFindMetaAssets } from '#/src/api/datamodel';
import { Skeleton } from '#/src/components/Skeleton/Skeleton';
import MenuFilter from '#/src/components/filters/MenuFilter';
import { LoadingScreen } from '#/src/components/visualizations/LoadingScreen';
import { FacebookFeed } from '#/src/components/AdCreative/formats/FacebookFeed';
import { Creative } from '#/src/components/AdCreative/formats/Creative';
import { AdFormat } from '#/src/components/AdCreative/formats/adFormat';
import { Button } from '#/src/components/Button';
import { useBriefQuery } from '#/src/components/AdCreative/Brief/useBriefQuery';

interface AdCreativeProps {
  adId: string;
  accountId: string;
  title?: string;
  body?: string;
  cta?: string;
  ctaUrl?: string;
  format?: AdFormat;
}

export const AdCreative: React.FC<AdCreativeProps> = (props) => {
  const {
    accountId,
    adId,
    title,
    body,
    cta,
    ctaUrl,
    format = AdFormat.CREATIVE,
    onBriefGenerated
  } = props;

  const [asset, setAsset] = useState<any>(null);
  const [assets, setAssets] = useState<any[]>([]);
  const [isMediaLoading, setIsMediaLoading] = useState(true);

  const { data, isLoading } = useFindMetaAssets({
    adId,
    accountId
  });

  const handleGenerateBrief = useBriefQuery({
    asset,
    onBriefGenerated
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

  return (
    <ParentSize className={'flex justify-center'}>
      {(parent) => (
        <div className={'flex flex-col flex-1 relative justify-center items-center gap-y-6'}>
          <div className={'w-full relative flex flex-1 rounded-lg'}>
            <LoadingScreen
              size={'medium'}
              isLoading={isLoading || isMediaLoading}
              className={'rounded-lg'}
            />

            {format === AdFormat.META_FEED ? (
              <FacebookFeed
                title={title}
                body={body}
                cta={cta}
                ctaUrl={ctaUrl}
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

          <Skeleton active={isLoading}>
            <MenuFilter
              label={'Asset'}
              buttonProps={{ className: assets?.length ? '' : 'opacity-0' }}
              value={asset?.id}
              options={assets.map((a) => ({ label: a.title, value: a.id }))}
              onChange={(assetId) => {
                setIsMediaLoading(true);
                setAsset(assets?.find((v) => v.id == assetId));
              }}
            />
          </Skeleton>
          <div className={'flex w-96 items-center justify-center'}>
            <Button color={'secondary'} onClick={handleGenerateBrief}>
              Generate creative brief
            </Button>
          </div>
        </div>
      )}
    </ParentSize>
  );
};
