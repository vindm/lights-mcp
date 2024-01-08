import React, { useEffect, useState } from 'react';
import { Skeleton } from '#/packages/ui';
import { AdBreakdownModelValue } from '#/src/hooks/AdBreakdownModel';
import { useAdsCreatives } from './useAdsCreatives';
import { AdCreative, AdCreativeAsset } from './types';
import { AdCreativeInsightType, AdFormat } from './enums';
import { AdsSelector } from './AdsSelector';
import { AdFormatSelector } from './AdFormatSelector';
import { AdCreativePreview } from './AdCreativePreview';
import { AdCreativeInsights } from './AdCreativeInsights/AdCreativeInsights';
import { AdCreativeInsightsSwitcher } from './AdCreativeInsights/AdCreativeInsightsSwitcher';
import { BriefStream } from './AdCreativeBrief/BriefStream';
import DateRangeFilter from '#/src/components/filters/DateRangeFilter';
import { useFindMetaAssets } from '#/src/api/datamodel';

export const AdCreatives: React.FC<{
  adBreakdownData: any;
  modelData: AdBreakdownModelValue;
  countAdId: number;
}> = (props) => {
  const { adBreakdownData, modelData, countAdId } = props;

  const {
    ads,
    model,
    isFetching: isLoading
  } = useAdsCreatives({
    data: adBreakdownData,
    modelData
  });

  const [adId, setAdId] = useState<AdCreative['adId'] | undefined>(ads?.[0]?.adId);
  const [asset, setAsset] = useState<AdCreativeAsset | undefined>(undefined);
  const [view, setView] = useState(AdCreativeInsightType.INSIGHTS);

  const ad = ads?.find((item) => item.adId === adId);

  const { data: assets, isLoading: isAssetsLoading } = useFindMetaAssets({
    adId,
    accountId: model?.modelData.adsAccountId || ''
  });

  useEffect(() => {
    if (ads?.length && !adId) {
      setAdId(ads?.[0]?.adId);
    }
  }, [ads]);

  return (
    <div className={'flex flex-col flex-1'}>
      <div
        className={
          'flex px-6 py-3 mt-6 border border-neutral-2 bg-gray-50 items-center justify-between gap-x-3'
        }
      >
        <div className={'flex gap-2 items-center flex-wrap'}>
          {countAdId > 1 ? (
            <Skeleton active={!ads.length || !adId} width={'192px'}>
              <AdsSelector items={ads} selected={adId || ''} setSelected={setAdId} />
            </Skeleton>
          ) : null}

          {/*<Skeleton active={!ads.length}>*/}
          {/*  <AdFormatSelector format={format} setFormat={setFormat} />*/}
          {/*</Skeleton>*/}

          <Skeleton active={!ads.length || !adId}>
            <DateRangeFilter
              size={'xs'}
              value={model.modelData.period}
              // buttonProps={{ isStatic: Boolean(disabled) }}
              onChange={model.setPeriod}
            />
          </Skeleton>
        </div>

        <AdCreativeInsightsSwitcher value={view} onChange={setView} />
      </div>

      <div
        className={
          'flex flex-col sm:flex-row relative divide-y sm:divide-y-0 sm:divide-x min-h-[720px]'
        }
      >
        <div className={'sm:flex-1'}>
          <div className={'overflow-y-auto h-full bg-gray-100'}>
            <div className={'flex flex-1 min-h-full max-w-full justify-center items-center'}>
              <div
                className={
                  'flex flex-1 w-full max-h-full justify-center items-center gap-x-6 rounded-b-lg'
                }
              >
                <AdCreativePreview
                  ad={ad}
                  assets={assets}
                  isLoading={isAssetsLoading}
                  onAssetChange={setAsset}
                />
              </div>
            </div>
          </div>
        </div>

        <div className={'relative flex-1'}>
          <div className={'absolute inset-0 sm:overflow-y-auto'}>
            {view === AdCreativeInsightType.INSIGHTS ? (
              <AdCreativeInsights ad={ad} model={model} isLoading={isLoading} />
            ) : null}
            {view === AdCreativeInsightType.BRIEF ? (
              <BriefStream ad={ad} asset={asset} isAssetLoading={isAssetsLoading} />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
