import { ShareIcon } from '@heroicons/react/24/outline';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { AD_ID_BY_PLATFORM } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import type { ContentItem } from '#/packages/content-item/types/ContentItem';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { Button, Skeleton } from '#/packages/ui';
import { copyToClipboard } from '#/packages/ui/src/hooks/useCopyToClipboard/useCopyToClipboard';
import { AdCreativesFilters } from '#/src/components/AdCreative/AdCreativesFilters';
import { AdCreativesGallery } from '#/src/components/AdCreative/AdCreativesGallery';
import { useCreativeAssetQuery } from '#/src/components/AdCreative/useCreativeAssetQuery';
import { useFirstAds, usePreviewAds } from '#/src/components/AdCreative/usePreviewAds';
import { AdCreativeInsights } from '#/src/components/AdCreativeInsights/AdCreativeInsights';
import { AdCreativeSuggestions } from '#/src/components/AdCreativeSuggestions/AdCreativeSuggestions';
import { ErrorMessage } from '#/src/components/ErrorMessage';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { AdCreative } from '#/src/types/AdCreative';
import { AdCreativeInsightsSwitcher } from './AdCreativeInsightsSwitcher';
import { AdCreativeInsightType } from './enums';
import { useGeneratePublicAdPreviewMutation } from './useAdPreviewCreateMutation';

export const AdCreatives: React.FC<{
  id: ContentItem['id'];
  disabled?: boolean;
  adBreakdownData: any;
  adsAccounts: AdsAccount[];
  modelData: AdBreakdownSpecs;
  countAdId: number;
}> = (props) => {
  const { id, disabled, adsAccounts, adBreakdownData, modelData, countAdId } = props;
  const idAttr = AD_ID_BY_PLATFORM[adsAccounts?.[0]?.type] || Breakdown.AD_ID;

  const [view, setView] = useState(AdCreativeInsightType.INSIGHTS);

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
    publicMode: disabled
  });

  const adIndex = ads?.findIndex((item) => item[idAttr as keyof AdCreative] === adId);
  const ad = ads?.[adIndex];

  const adsAccountId = ad?.[Breakdown.AD_ACCOUNT_ID] || firstAd?.[Breakdown.AD_ACCOUNT_ID];
  const imageHash = ad?.[Breakdown.DYNAMIC_IMAGE_HASH] || firstAd?.[Breakdown.DYNAMIC_IMAGE_HASH];
  const videoId = ad?.[Breakdown.DYNAMIC_VIDEO_ID] || firstAd?.[Breakdown.DYNAMIC_VIDEO_ID];
  const platform = ad?.[Breakdown.PLATFORM] || firstAd?.[Breakdown.PLATFORM];
  const adsAccountName = ad?.[Breakdown.AD_ACCOUNT_NAME] || firstAd?.[Breakdown.AD_ACCOUNT_NAME];
  const adsAccount = adsAccounts.find((acc) => acc.adsAccountId === adsAccountId);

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

  const { mutate, isPending } = useGeneratePublicAdPreviewMutation({
    onSuccess: (response) => {
      copyToClipboard(`${window.location.origin}/ads/${response.value}`);
      toast.success('Link copied!');
    },
    onError: (error) => {
      console.error(error);
      toast.error('Something went wrong');
    }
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
          <Skeleton active={!adId || !ads?.length || isAdsLoading}>
            <Button
              icon={ShareIcon}
              color={'primary'}
              isLoading={isPending}
              onClick={() => {
                if (!adsAccountId || !adId) {
                  return;
                }

                mutate({ contentItemId: id, accountId: adsAccountId, adId });
              }}
            >
              Share ad
            </Button>
          </Skeleton>

          <AdCreativeInsightsSwitcher value={view} onChange={setView} />
        </div>
      </div>

      <div
        className={
          'flex flex-col sm:flex-row relative divide-y sm:divide-y-0 sm:divide-x sm:overflow-hidden'
        }
      >
        <AdCreativesGallery
          idAttr={idAttr}
          adId={adId}
          ads={ads}
          assets={assets}
          platform={platform}
          adsAccountName={adsAccountName}
          isAssetLoading={isAssetLoading}
          isAssetError={isAssetError}
          isAdsLoading={isAdsLoading || isFirstAdsLoading}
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
