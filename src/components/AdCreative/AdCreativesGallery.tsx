import {
  ArrowUturnLeftIcon,
  ArrowUturnRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/react/24/solid';
import React, { useEffect, useMemo, useState } from 'react';
import { useChatWithDataContext } from '#/packages/ai-copilot/hooks/useChatWithDataContext';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { Button, classNames } from '#/packages/ui';
import { AdCreativePreview } from '#/src/components/AdCreativePreview/AdCreativePreview';
import { AdCreativeAsset, AdCreativeAssetType } from '#/src/types/AdCreative';

export const AdCreativesGallery = (props) => {
  const {
    ads,
    idAttr,
    isAdsLoading,
    adsAccounts,
    adId,
    setAdId,
    asset,
    isAssetLoading,
    isAssetError
  } = props;

  const [isMediaLoading, setIsMediaLoading] = useState<boolean>(true);
  const [isTransition, setIsTransition] = useState<boolean>(true);

  const adIndex = ads?.findIndex((item) => item[idAttr] === adId);
  const ad = ads?.[adIndex];
  const adsAccount = adsAccounts.find((acc) => acc.adsAccountId === ad?.[Breakdown.AD_ACCOUNT_ID]);

  const prevAd = ads?.[adIndex - 1];
  const nextAd = ads?.[adIndex + 1];

  const { adChatState, setAdChatState } = useChatWithDataContext();
  const imageHistory = useMemo(() => adChatState.adgen_urls ?? [], [adChatState.adgen_urls]);
  const currentHistoryIndex = adChatState.selected_adgen_url_index ?? -1;

  useEffect(() => {
    const timer = isTransition && setTimeout(() => setIsTransition(false), 1000);
    return () => (timer ? clearTimeout(timer) : undefined);
  }, [asset]);

  // Select the last image in the history when the history changes
  useEffect(() => {
    setAdChatState((prevState) => ({
      ...prevState,
      selected_adgen_url_index: imageHistory.length - 1
    }));
  }, [imageHistory]);

  const currentAsset: AdCreativeAsset | undefined = useMemo(() => {
    if (currentHistoryIndex == -1 || !imageHistory[currentHistoryIndex] || !asset) {
      return asset;
    }

    return {
      ...asset,
      source:
        currentHistoryIndex >= 0 && imageHistory[currentHistoryIndex]
          ? imageHistory[currentHistoryIndex]
          : asset?.source
    };
  }, [asset, currentHistoryIndex, imageHistory]);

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

  return (
    <div
      className={
        'flex sm:flex-1 bg-gray-100 relative justify-center sm:overflow-y-auto overflow-x-hidden scrollbar'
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
          className={classNames('-translate-y-2.5 p-2', prevAd ? '' : 'hidden')}
          noBorder
          icon={ChevronLeftIcon}
          isDisabled={!prevAd}
          onClick={() => {
            setIsTransition(true);
            setAdId(prevAd?.adId);
            setAdChatState((prevState) => ({
              ...prevState,
              adgen_urls: [],
              selected_adgen_url_index: -1
            }));
          }}
        />
      </div>

      {/* Main Content */}
      <div className={'h-full flex-1'} style={{ maxWidth: `calc(100% - 64px)` }}>
        <div className={'h-full sm:min-h-[720px]'}>
          <div className={'flex flex-1 min-h-full max-w-full justify-center items-center'}>
            <div
              className={
                'flex flex-col flex-1 w-full max-h-full justify-center items-center gap-x-6 rounded-b-lg'
              }
            >
              {/* Undo/Redo Controls */}
              {imageHistory.length > 0 && (
                <div className='flex gap-2 justify-center py-2'>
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
                asset={currentAsset}
                adsAccount={adsAccount}
                isError={isAssetError}
                isLoading={isAssetLoading || isAdsLoading || isTransition}
                isMediaLoading={isMediaLoading}
                setIsMediaLoading={setIsMediaLoading}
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
          className={classNames('-translate-y-2.5 p-2', nextAd ? '' : 'hidden')}
          noBorder
          icon={ChevronRightIcon}
          isDisabled={!nextAd}
          onClick={() => {
            setIsTransition(true);
            setAdId(nextAd?.adId);
            setAdChatState((prevState) => ({
              ...prevState,
              adgen_urls: [],
              selected_adgen_url_index: -1
            }));
          }}
        />
      </div>
    </div>
  );
};
