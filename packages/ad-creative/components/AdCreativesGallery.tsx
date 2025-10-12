'use client';
import { ShareIcon } from '@heroicons/react/24/outline';
import {
  ArrowUturnLeftIcon,
  ArrowUturnRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/react/24/solid';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { AdCreativeFormatSelector } from '#/packages/ad-creative/components/AdCreativePreview/AdCreativeFormatSelector';
import {
  AdCreativeFormat,
  AdCreativePreview,
  AdCreativePreviewComponents
} from '#/packages/ad-creative/components/AdCreativePreview/AdCreativePreview';
import { useGeneratePublicAdPreviewMutation } from '#/packages/ad-creative/queries/useAdPreviewCreateMutation';
import { AdCreativeAsset, AdCreativeAssetType } from '#/packages/ad-creative/types/AdCreative';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { useChatWithDataContext } from '#/packages/ai-copilot/hooks/useChatWithDataContext';
import { useAnalytics } from '#/packages/analytics';
import { Button, Skeleton, classNames } from '#/packages/ui';
import { copyToClipboard } from '#/packages/ui/src/hooks/useCopyToClipboard/useCopyToClipboard';
import waves2Svg from '#/packages/ui/src/illustrations/waves2.svg';

export const AdCreativesGallery = (props) => {
  const {
    id,
    ads,
    idAttr,
    isAdsLoading = false,
    adId,
    setAdId,
    platform,
    adsAccountId,
    adsAccountName,
    assets,
    isAssetLoading = false,
    isAssetError = false,
    hideFormatSelector = false
  } = props;

  const analytics = useAnalytics();

  const [isMediaLoading, setIsMediaLoading] = useState<boolean>(true);
  const [isTransition, setIsTransition] = useState<boolean>(true);

  const adIndex = ads?.findIndex((item) => item[idAttr] === adId);
  const ad = ads?.[adIndex];

  const prevAd = ads?.[adIndex - 1];
  const nextAd = ads?.[adIndex + 1];

  const [assetIndex, setAssetIndex] = useState<number>(0);

  const { adChatState, setAdChatState } = useChatWithDataContext();
  const imageHistory = useMemo(() => adChatState.adgen_urls ?? [], [adChatState.adgen_urls]);
  const currentHistoryIndex = adChatState.selected_adgen_url_index ?? -1;

  useEffect(() => {
    const timer = isTransition && setTimeout(() => setIsTransition(false), 1000);
    return () => (timer ? clearTimeout(timer) : undefined);
  }, [assets]);

  // Select the last image in the history when the history changes
  useEffect(() => {
    setAdChatState((prevState) => ({
      ...prevState,
      selected_adgen_url_index: imageHistory.length - 1
    }));
  }, [imageHistory]);

  const isNotCarouselWithMultipleAssets =
    ad?.assetType !== AdCreativeAssetType.CAROUSEL && assets?.length > 1 && ads?.length === 1;

  const currentAssets: AdCreativeAsset | undefined = useMemo(() => {
    const finalAssets = isNotCarouselWithMultipleAssets ? [assets?.[assetIndex]] : assets;

    if (currentHistoryIndex == -1 || !imageHistory[currentHistoryIndex] || !finalAssets?.[0]) {
      return finalAssets;
    }

    return finalAssets.map((asset) => ({
      ...asset,
      source:
        currentHistoryIndex >= 0 && imageHistory[currentHistoryIndex]
          ? imageHistory[currentHistoryIndex]
          : asset.source
    }));
  }, [isNotCarouselWithMultipleAssets, assets, assetIndex, currentHistoryIndex, imageHistory]);

  const canUndo = currentHistoryIndex >= 0;
  const canRedo = currentHistoryIndex < imageHistory.length - 1;

  const handleUndo = () => {
    if (canUndo) {
      setAdChatState((prevState) => ({
        ...prevState,
        selected_adgen_url_index: currentHistoryIndex - 1
      }));
    }
  };

  const handleRedo = () => {
    if (canRedo) {
      setAdChatState((prevState) => ({
        ...prevState,
        selected_adgen_url_index: currentHistoryIndex + 1
      }));
    }
  };

  const [format, setFormat] = useState<Platform | AdCreativeFormat>(
    AdCreativePreviewComponents[platform] ? platform : AdCreativeFormat.CREATIVE
  );

  const { mutate, isPending } = useGeneratePublicAdPreviewMutation({
    onSuccess: (response) => {
      copyToClipboard(`${window.location.origin}/ads/${response.value}`);
      toast.success('Link copied!');
      analytics.track('ad-asset.share');
    },
    onError: (error) => {
      console.error(error);
      toast.error('Something went wrong');
    }
  });

  const switchAdsOrder = useCallback(
    (next: boolean) => {
      if (isNotCarouselWithMultipleAssets) {
        setAssetIndex((currentIndex) => {
          const newIndex = next ? currentIndex + 1 : currentIndex - 1;
          return newIndex < 0 ? assets?.length - 1 : newIndex >= assets?.length ? 0 : newIndex;
        });
        return;
      }

      setIsTransition(true);
      setAdId(next ? nextAd?.[idAttr] : prevAd?.[idAttr]);
      setAdChatState((prevState) => ({
        ...prevState,
        adgen_urls: [],
        selected_adgen_url_index: -1
      }));
    },
    [
      isNotCarouselWithMultipleAssets,
      nextAd,
      prevAd,
      setAdId,
      idAttr,
      setAdChatState,
      assets?.length
    ]
  );

  return (
    <div className={classNames('flex flex-col sm:flex-1 bg-gray-100 relative', props.className)}>
      <div
        className={
          'flex flex-1 w-full justify-center sm:overflow-y-auto overflow-x-hidden scrollbar relative'
        }
      >
        {/* Previous Ad Button */}
        <div
          className={
            'sticky z-10 left-0.5 top-0 bottom-0 w-0 sm:h-full min-w-8 flex items-center justify-center'
          }
          style={{ width: `calc(50% - 210px)` }}
        >
          <Button
            size={'lg'}
            color={'neutral'}
            weight={'ghost'}
            className={classNames(
              '-translate-y-2.5 p-2 -ml-4 sm:-ml-6',
              (prevAd && setAdId) || isNotCarouselWithMultipleAssets ? '' : 'hidden'
            )}
            noBorder
            icon={ChevronLeftIcon}
            isDisabled={isNotCarouselWithMultipleAssets ? false : !prevAd}
            onClick={() => {
              switchAdsOrder(false);
            }}
          />
        </div>

        {/* Main Content */}
        <div className={'h-full flex-1'} style={{ maxWidth: `calc(100% - 64px)` }}>
          <div
            className={classNames(
              `absolute inset-0 bg-secondary-50 opacity-50`,
              (isMediaLoading || isAdsLoading) && 'animate-pulse'
            )}
            style={{
              WebkitMaskImage: `url(${waves2Svg.src})`,
              maskImage: `url(${waves2Svg.src})`,
              WebkitMaskSize: 'cover',
              maskSize: 'cover',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
              WebkitMaskRepeat: 'repeat-y',
              maskRepeat: 'repeat-y'
            }}
          />
          <div className={'flex h-full sm:min-h-[600px]'}>
            <div className={'flex flex-1 min-h-full max-w-full justify-center items-center'}>
              <div className={'flex flex-col flex-1 w-full max-h-full  gap-x-6 rounded-b-lg'}>
                {/* Undo/Redo Controls */}
                {imageHistory.length > 0 && (
                  <div className='flex gap-2 justify-center py-2 relative z-10'>
                    <Button
                      size='sm'
                      isDisabled={!canUndo}
                      color='default'
                      onClick={handleUndo}
                      icon={ArrowUturnLeftIcon}
                    />
                    <Button
                      size='sm'
                      color='default'
                      isDisabled={!canRedo}
                      onClick={handleRedo}
                      icon={ArrowUturnRightIcon}
                    />
                  </div>
                )}
                <AdCreativePreview
                  ad={ad}
                  assets={currentAssets}
                  platform={platform}
                  format={format}
                  setFormat={setFormat}
                  adsAccountName={adsAccountName}
                  isError={isAssetError}
                  isLoading={isAssetLoading || isAdsLoading || isTransition}
                  isMediaLoading={isMediaLoading}
                  setIsMediaLoading={setIsMediaLoading}
                  hideFormatSelector={hideFormatSelector}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Next Ad Button */}
        <div
          className={
            'sticky z-10 right-0.5 top-0 bottom-0 w-0 sm:h-full min-w-8 flex items-center justify-center'
          }
          style={{ width: `calc(50% - 210px)` }}
        >
          <Button
            size={'lg'}
            color={'neutral'}
            weight={'ghost'}
            className={classNames(
              '-translate-y-2.5 p-2',
              (nextAd && setAdId) || isNotCarouselWithMultipleAssets ? '' : 'hidden'
            )}
            noBorder
            icon={ChevronRightIcon}
            isDisabled={isNotCarouselWithMultipleAssets ? false : !nextAd}
            onClick={() => {
              switchAdsOrder(true);
            }}
          />
        </div>
      </div>

      {hideFormatSelector ? null : (
        <div className={'flex flex-col shrink-0 truncate sticky bottom-0'}>
          <div className={'flex gap-x-2 w-full bg-gray-100 py-3 px-6 justify-between border-t'}>
            {AdCreativePreviewComponents[platform as keyof typeof AdCreativePreviewComponents] ? (
              <Skeleton active={isAssetLoading || isAdsLoading || isTransition}>
                <AdCreativeFormatSelector
                  format={format}
                  setFormat={setFormat}
                  platform={platform}
                />
              </Skeleton>
            ) : null}
            <Skeleton active={isAssetLoading || isAdsLoading || isTransition}>
              <Button
                icon={ShareIcon}
                color={'white'}
                weight='ghost'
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
          </div>
        </div>
      )}
    </div>
  );
};
