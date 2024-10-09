import React, { useMemo, useRef } from 'react';
import { AD_ID_BY_PLATFORM } from '#/packages/ads-account/constants/Platform';
import type { ModelField } from '#/packages/model-field/types/ModelField';
import { MenuKey, classNames } from '#/packages/ui';
import { useCreativeAssetQuery } from '#/src/components/AdCreative/useCreativeAssetQuery';
import { useAdMetrics } from '#/src/components/AdCreativeInsights/useAdMetrics';
import { MetricsDropdown } from '#/src/components/metrics/MetricsDropdown';
import type { AdBreakdownModel, AdBreakdownSpecsSort } from '#/src/types/AdBreakdownModel';
import type { AdCreative } from '#/src/types/AdCreative';
import { AdCreativeAssetType } from '#/src/types/AdCreative';
import { Breakdown } from '#/src/types/Breakdown';
import { Result } from './Result';
import { useAdsCreativesForSuggestions } from './useAdsCreativesForSuggestions';
import { useOptimizationMetrics } from './useOptimizationMetrics';

export const AdCreativeSuggestions: React.FC<{
  ad?: AdCreative;
  model: AdBreakdownModel;
  disabled?: boolean;
  isLoading?: boolean;
}> = (props) => {
  const { ad, model, disabled, isLoading } = props;

  const adId = ad?.[AD_ID_BY_PLATFORM[model.adsAccount?.type] || Breakdown.AD_ID];

  const { data: asset, isLoading: isAssetsLoading } = useCreativeAssetQuery({
    id: model.id,
    adId,
    disabled,
    adsAccount: model.adsAccount
  });

  const barRef = useRef<HTMLDivElement>(null);

  const { metric, setMetric, selectedField, measurementOptions } = useOptimizationMetrics({
    modelData: model.modelData,
    asset
  });

  const sort = useMemo<AdBreakdownSpecsSort[] | undefined>(
    () => (metric ? [{ propertyName: metric, direction: 'DESC' }] : undefined),
    [metric]
  );

  const { metrics: adMetrics, isLoading: isAdMetricsLoading } = useAdMetrics({
    adId,
    model,
    disabled
  });
  const { ads, isFetching: isAdsFetching } = useAdsCreativesForSuggestions({
    model,
    sort,
    disabled,
    currentAd: ad
  });

  const targetAd = useMemo(() => ({ ...adMetrics, ...ad }), [ad, adMetrics]);

  return (
    <div className={'flex flex-col flex-1 h-full'}>
      <div
        ref={barRef}
        className={classNames(
          'relative w-full flex gap-x-2 items-center justify-between',
          'py-4 px-6 bg-gray-50 border-b border-neutral-2'
        )}
      >
        <div className={'flex flex-col gap-y-0.5'}>
          <h3 className={'text-sm font-semibold'}>Optimization metric</h3>
          <p className={'text-xs text-gray-500'}>
            Choose a performance metric you want to optimize
          </p>
        </div>
        <MetricsDropdown
          withChevron
          triggerRef={barRef}
          buttonProps={{ clickArea: true }}
          placement={'bottom'}
          offset={0}
          crossOffset={-14}
          width={`${barRef.current?.clientWidth}px`}
          label={selectedField?.name || 'Choose metric'}
          options={measurementOptions || []}
          selectedKeys={[metric as MenuKey].filter(Boolean)}
          selectionMode={'single'}
          onAction={(val) => setMetric(val as ModelField['propertyName'])}
        />
      </div>

      {isLoading || isAssetsLoading || !targetAd ? null : (
        <Result
          isLoading={isAdsFetching || isAdMetricsLoading}
          metric={metric}
          modelData={model.modelData}
          adsAccount={model.adsAccount}
          ad={{
            ...targetAd,
            imageUrl:
              asset?.type === AdCreativeAssetType.IMAGE
                ? asset?.source
                : targetAd.largeThumbnailUrl || ad.thumbnailUrl
          }}
          refAds={ads.map((ad) => ({
            ...ad,
            imageUrl: ad.largeThumbnailUrl || ad.thumbnailUrl
          }))}
        />
      )}
    </div>
  );
};
