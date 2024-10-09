import React, { useState } from 'react';
import { AD_ID_BY_PLATFORM } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import type { ContentItem } from '#/packages/content-item/types/ContentItem';
import { AdCreativesFilters } from '#/src/components/AdCreative/AdCreativesFilters';
import { AdCreativesGallery } from '#/src/components/AdCreative/AdCreativesGallery';
import { useAdCreativeModel } from '#/src/components/AdCreative/useAdCreativeModel';
import { useCreativeAssetQuery } from '#/src/components/AdCreative/useCreativeAssetQuery';
import { usePreviewAds } from '#/src/components/AdCreative/usePreviewAds';
import { AdCreativeInsights } from '#/src/components/AdCreativeInsights/AdCreativeInsights';
import { AdCreativeSuggestions } from '#/src/components/AdCreativeSuggestions/AdCreativeSuggestions';
import { ErrorMessage } from '#/src/components/ErrorMessage';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { AdCreativeInsightsSwitcher } from './AdCreativeInsightsSwitcher';
import { AdCreativeInsightType } from './enums';

export const AdCreatives: React.FC<{
  id: ContentItem['id'];
  disabled?: boolean;
  adBreakdownData: any;
  adsAccount: AdsAccount;
  modelData: AdBreakdownSpecs;
  countAdId: number;
}> = (props) => {
  const { id, disabled, adsAccount, adBreakdownData, modelData, countAdId } = props;
  const idAttr = AD_ID_BY_PLATFORM[adsAccount?.type] || Breakdown.AD_ID;

  const [view, setView] = useState(AdCreativeInsightType.INSIGHTS);

  const model = useAdCreativeModel({
    id,
    adsAccount,
    breakdown: modelData?.config.breakdown && adBreakdownData[modelData.config.breakdown],
    modelData,
    assetType: adBreakdownData?.assetType
  });

  const { ad, ads, adId, setAdId, isAdsError, isAdsLoading } = usePreviewAds({
    id,
    idAttr,
    disabled,
    adsAccount,
    adBreakdownData,
    modelData
  });

  const {
    data: asset,
    isLoading: isAssetLoading,
    isError: isAssetError
  } = useCreativeAssetQuery({
    id,
    disabled,
    adId,
    adsAccount
  });

  if (isAdsError) {
    return <ErrorMessage className={'sm:min-h-[720px]'} />;
  }

  return (
    <div className={'flex flex-col flex-1 sm:overflow-hidden'}>
      <div
        className={
          'flex flex-wrap items-center justify-between px-6 py-3 mt-6 gap-3 border border-neutral-2 bg-gray-50'
        }
      >
        <AdCreativesFilters
          ads={ads}
          adId={adId}
          model={model}
          countAdId={countAdId}
          idAttr={idAttr}
          setAdId={setAdId}
        />

        <div className={'max-sm:hidden'}>
          <AdCreativeInsightsSwitcher value={view} onChange={setView} />
        </div>
      </div>

      <div
        className={
          'flex flex-col sm:flex-row relative divide-y sm:divide-y-0 sm:divide-x sm:overflow-hidden'
        }
      >
        <AdCreativesGallery
          adId={adId}
          ads={ads}
          adsAccount={adsAccount}
          asset={asset}
          isAssetLoading={isAssetLoading}
          isAssetError={isAssetError}
          isAdsLoading={isAdsLoading}
          setAdId={setAdId}
        />

        <div className={'relative flex-1'}>
          <div className={'flex sm:absolute inset-0'}>
            <div className={'h-full w-full sm:overflow-y-auto scrollbar'}>
              <div className={'flex flex-col w-full pb-6 min-h-full'}>
                <div className={'flex sm:hidden p-4 pb-0 justify-center'}>
                  <AdCreativeInsightsSwitcher value={view} onChange={setView} />
                </div>
                {view === AdCreativeInsightType.INSIGHTS ? (
                  <AdCreativeInsights
                    ad={ad}
                    asset={asset}
                    model={model}
                    disabled={disabled}
                    isLoading={isAdsLoading}
                  />
                ) : null}
                {view === AdCreativeInsightType.SUGGESTIONS ? (
                  <AdCreativeSuggestions
                    ad={ad}
                    asset={asset}
                    model={model}
                    disabled={disabled}
                    isLoading={isAdsLoading}
                  />
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
