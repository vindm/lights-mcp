import React, { useEffect, useMemo } from 'react';
import { useAdMetrics } from '#/packages/ad-creative/hooks/useAdMetrics';
import type { AdCreative, AdCreativeAsset } from '#/packages/ad-creative/types/AdCreative';
import { AdCreativeAssetType } from '#/packages/ad-creative/types/AdCreative';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { CopilotChat } from '#/packages/ai-copilot/components/CopilotChat';
import { useChatWithDataContext } from '#/packages/ai-copilot/hooks/useChatWithDataContext';
import { CopilotTypeProvider } from '#/packages/ai-copilot/hooks/useCopilotTypeContext';
import { CopilotType } from '#/packages/ai-copilot/types';
import type { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { classNames } from '#/packages/ui';

export const AdCreativeSuggestions: React.FC<{
  ad?: AdCreative;
  idAttr: string;
  asset?: AdCreativeAsset;
  model: AdBreakdownModel;
  adsAccount?: AdsAccount;
  disabled?: boolean;
  isLoading?: boolean;
}> = (props) => {
  const { ad, idAttr, asset, model, disabled, isLoading } = props;

  const adId = ad?.[idAttr];
  const { setAd } = useChatWithDataContext();

  const { metrics: adMetrics, isLoading: isAdMetricsLoading } = useAdMetrics({
    adId,
    model,
    disabled
  });

  const targetAd = useMemo(() => ({ ...adMetrics, ...ad }), [ad, adMetrics]);

  useEffect(() => {
    setAd({
      ...targetAd,
      id: adId,
      isLoading: isAdMetricsLoading || isLoading || !adId,
      assetUrl: asset?.source,
      imageUrl:
        asset?.type === AdCreativeAssetType.IMAGE
          ? asset?.source
          : targetAd?.largeThumbnailUrl || ad?.thumbnailUrl
    });
  }, [
    targetAd,
    adId,
    setAd,
    isLoading,
    isAdMetricsLoading,
    asset?.source,
    asset?.type,
    ad?.thumbnailUrl
  ]);

  return (
    <div className={classNames('flex flex-col flex-1 h-full')}>
      <CopilotTypeProvider copilotType={CopilotType.AD}>
        <CopilotChat />
      </CopilotTypeProvider>
    </div>
  );
};
