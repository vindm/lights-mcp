import React, { useEffect, useMemo, useRef } from 'react';
import { AD_ID_BY_PLATFORM } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ChatWithDataWidget } from '#/packages/ai-copilot/components/ChatWithData';
import { useChatWithDataContext } from '#/packages/ai-copilot/hooks/useChatWithDataContext';
import { CopilotTypeProvider } from '#/packages/ai-copilot/hooks/useCopilotTypeContext';
import { CopilotType } from '#/packages/ai-copilot/types';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import type { ModelField } from '#/packages/model-field/types/ModelField';
import { MenuKey, classNames } from '#/packages/ui';
import { useAdMetrics } from '#/src/components/AdCreativeInsights/useAdMetrics';
import { MetricsDropdown } from '#/src/components/metrics/MetricsDropdown';
import type { AdBreakdownModel, AdBreakdownSpecsSort } from '#/src/types/AdBreakdownModel';
import type { AdCreative, AdCreativeAsset } from '#/src/types/AdCreative';
import { AdCreativeAssetType } from '#/src/types/AdCreative';
import { Result } from './Result';
import { useAdsCreativesForSuggestions } from './useAdsCreativesForSuggestions';
import { useOptimizationMetrics } from './useOptimizationMetrics';

export const AdCreativeSuggestions: React.FC<{
  ad?: AdCreative;
  asset?: AdCreativeAsset;
  model: AdBreakdownModel;
  adsAccount?: AdsAccount;
  disabled?: boolean;
  isLoading?: boolean;
}> = (props) => {
  const { ad, asset, model, adsAccount, disabled, isLoading } = props;

  const adId = ad?.[AD_ID_BY_PLATFORM[adsAccount?.type] || Breakdown.AD_ID];
  const { setAd } = useChatWithDataContext();

  const { metrics: adMetrics, isLoading: isAdMetricsLoading } = useAdMetrics({
    adId,
    model,
    disabled
  });

  const targetAd = useMemo(() => ({ ...adMetrics, ...ad }), [ad, adMetrics]);

  useEffect(() => {
    if (isAdMetricsLoading) {
      setAd(null);
    } else {
      setAd({
        ...targetAd,
        id: adId,
        assetUrl: asset?.source,
        imageUrl:
          asset?.type === AdCreativeAssetType.IMAGE
            ? asset?.source
            : targetAd?.largeThumbnailUrl || ad?.thumbnailUrl
      });
    }
  }, [targetAd, adId, setAd, isAdMetricsLoading, asset?.source, asset?.type, ad?.thumbnailUrl]);

  return (
    <div
      className={classNames(
        'flex flex-col flex-1 h-full',
        isLoading || isAdMetricsLoading || !adId ? 'opacity-50 pointer-events-none' : ''
      )}
    >
      <CopilotTypeProvider copilotType={CopilotType.AD}>
        <ChatWithDataWidget />
      </CopilotTypeProvider>
    </div>
  );
};
