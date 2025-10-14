import React, { useEffect, useState } from 'react';
import { AdCreativeInsights } from '#/packages/ad-creative/components/AdCreativeInsights/AdCreativeInsights';
import { AdCreativesFilters } from '#/packages/ad-creative/components/AdCreativesFilters';
import { AdCreativesGallery } from '#/packages/ad-creative/components/AdCreativesGallery';
import { AdCreativeSuggestions } from '#/packages/ad-creative/components/AdCreativeSuggestions/AdCreativeSuggestions';
import { useFirstAds } from '#/packages/ad-creative/hooks/useFirstAds';
import { usePreviewAds } from '#/packages/ad-creative/hooks/usePreviewAds';
import { useCreativeAssetQuery } from '#/packages/ad-creative/queries/useCreativeAssetQuery';
import { AdCreative } from '#/packages/ad-creative/types/AdCreative';
import { AD_ID_BY_PLATFORM } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import type { ContentItem } from '#/packages/content-item/types/ContentItem';
import { AD_CREATIVE_SUGGESTIONS_SOURCE } from '#/packages/content-item/utils/utm';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ErrorMessage } from '#/src/components/ErrorMessage';
import { AdCreativeInsightsSwitcher } from './AdCreativeInsightsSwitcher';
import { AdCreativeInsightType } from '../types/enums';
import { parseAdId } from '../utils/parseAdId';

export const AdCreatives: React.FC<{
  id: ContentItem['id'];
  disabled?: boolean;
  adBreakdownData: any;
  adsAccounts: AdsAccount[];
  modelData: AdBreakdownSpecs;
  countAdId: number;
}> = (props) => {
  const {
    id,
    disabled,
    adsAccounts,
    adBreakdownData: _adBreakdownData,
    modelData,
    countAdId
  } = props;

  const adBreakdownData = { ..._adBreakdownData, adId: parseAdId(_adBreakdownData.adId) };

  const [view, setViewState] = useState(AdCreativeInsightType.INSIGHTS);

  const setView = (view: AdCreativeInsightType) => {
    if (view === AdCreativeInsightType.SUGGESTIONS && disabled) {
      window.open(`/signup?utm_source=${AD_CREATIVE_SUGGESTIONS_SOURCE}`, '_blank');
      return;
    }

    setViewState(view);
  };

  const idAttr =
    Array.from(
      new Set(
        modelData.config.adsAccountIds.map((id) => adsAccounts.find((acc) => acc.id === id)?.type)
      )
    ).length > 1
      ? Breakdown.AD_ID
      : AD_ID_BY_PLATFORM[adsAccounts[0]?.type];

  const { model, firstAd, isFirstAdsLoading } = useFirstAds({
    id,
    idAttr,
    disabled,
    adsAccounts,
    adBreakdownData,
    modelData
  });

  const firstAdId = firstAd?.[idAttr];

  const [adId, setAdId] = useState<string | undefined>(
    firstAdId || adBreakdownData?.[idAttr] || undefined
  );

  const { ads, isAdsError, isAdsLoading } = usePreviewAds({
    model,
    enabled: Boolean(adId),
    publicMode: disabled,
    idAttr
  });

  const adIndex = ads?.findIndex((item) => item[idAttr as keyof AdCreative] === adId);
  const ad = ads?.[adIndex];

  const adsAccountId = ad?.[Breakdown.AD_ACCOUNT_ID] || firstAd?.[Breakdown.AD_ACCOUNT_ID];
  const imageHash = ad?.[Breakdown.DYNAMIC_IMAGE_HASH] || firstAd?.[Breakdown.DYNAMIC_IMAGE_HASH];
  const videoId = ad?.[Breakdown.DYNAMIC_VIDEO_ID] || firstAd?.[Breakdown.DYNAMIC_VIDEO_ID];
  const platform = ad?.[Breakdown.PLATFORM] || firstAd?.[Breakdown.PLATFORM];
  const adsAccount = adsAccounts.find((acc) => String(acc.adsAccountId) === String(adsAccountId));
  const adsAccountName = adsAccount?.adsAccountName;

  const {
    data: assets,
    isLoading: isAssetLoading,
    isError: isAssetError
  } = useCreativeAssetQuery({
    id,
    disabled,
    adId,
    adsAccountId,
    imageHash,
    videoId
  });

  useEffect(() => {
    if (!adId && firstAdId) {
      setAdId(firstAdId);
    }
  }, [firstAdId]);

  if (isAdsError) {
    return <ErrorMessage className={'sm:min-h-[720px]'} />;
  }

  return (
    <div className={'flex flex-col flex-1 sm:overflow-hidden'}>
      <div
        className={
          'flex flex-wrap items-center justify-between px-6 py-3 mt-6 gap-3 border border-neutral-200 bg-gray-50'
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

        <div className={'max-sm:hidden flex gap-4'}>
          <AdCreativeInsightsSwitcher value={view} onChange={setView} />
        </div>
      </div>

      <div
        className={
          'flex flex-col sm:flex-row relative divide-y sm:divide-y-0 sm:divide-x sm:overflow-hidden'
        }
      >
        <AdCreativesGallery
          id={id}
          idAttr={idAttr}
          adId={adId}
          ads={ads}
          assets={assets}
          platform={platform}
          adsAccountId={adsAccountId}
          adsAccountName={adsAccountName}
          isAssetLoading={isAssetLoading}
          isAssetError={isAssetError}
          isAdsLoading={isAdsLoading || isFirstAdsLoading}
          setAdId={setAdId}
        />

        <div className={'relative flex-1'}>
          <div className={'flex sm:absolute inset-0'}>
            <div className={'h-full w-full sm:overflow-y-auto scrollbar'}>
              <div className={'flex flex-col w-full min-h-full'}>
                <div className={'flex sm:hidden p-4 pb-0 justify-center'}>
                  <AdCreativeInsightsSwitcher value={view} onChange={setView} />
                </div>
                {view === AdCreativeInsightType.INSIGHTS ? (
                  <AdCreativeInsights
                    ad={ad}
                    idAttr={idAttr}
                    adsAccount={adsAccount}
                    asset={assets?.[0]}
                    model={model}
                    disabled={disabled}
                    isLoading={isAdsLoading || isFirstAdsLoading}
                  />
                ) : null}
                {view === AdCreativeInsightType.SUGGESTIONS ? (
                  <AdCreativeSuggestions
                    ad={ad}
                    idAttr={idAttr}
                    adsAccount={adsAccount}
                    asset={assets?.[0]}
                    model={model}
                    disabled={disabled}
                    isLoading={isAdsLoading || isFirstAdsLoading || isAssetLoading}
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
