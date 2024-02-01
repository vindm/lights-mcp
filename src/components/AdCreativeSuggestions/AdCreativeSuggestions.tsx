import React, { useMemo, useRef } from 'react';
import { classNames, MenuKey } from '#/packages/ui';
import type { AdCreative, AdCreativeAsset } from '#/src/types/AdCreative';
import { AdCreativeAssetType } from '#/src/types/AdCreative';
import { MetricsDropdown } from '#/src/components/metrics/MetricsDropdown';
import { useAdsCreativesForSuggestions } from './useAdsCreativesForSuggestions';
import { useOptimizationMetrics } from './useOptimizationMetrics';
import { Result } from './Result';
import { AdBreakdownModel, AdBreakdownSpecsSort } from '#/src/types/AdBreakdownModel';
import { ModelField } from '#/src/types/ModelField';
import { ContentItem } from '#/src/types/ContentItem';

export const AdCreativeSuggestions: React.FC<{
  id: ContentItem['id'];
  ad: AdCreative;
  disabled?: boolean;
  asset?: AdCreativeAsset;
  model: AdBreakdownModel;
  isAssetsLoading?: boolean;
}> = (props) => {
  const { ad, asset, disabled, isAssetsLoading, model } = props;

  const barRef = useRef<HTMLDivElement>(null);

  const { metric, setMetric, selectedField, measurementOptions } = useOptimizationMetrics({
    modelData: model.modelData,
    asset
  });

  const sort = useMemo<AdBreakdownSpecsSort[] | undefined>(
    () => (metric ? [{ propertyName: metric, direction: 'DESC' }] : undefined),
    [metric]
  );

  const { ads, isFetching: isAdsFetching } = useAdsCreativesForSuggestions({
    model,
    sort,
    disabled,
    currentAd: ad
  });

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

      {isAssetsLoading ? null : (
        <Result
          isLoading={isAdsFetching}
          metric={metric}
          modelData={model.modelData}
          ad={{
            ...ad,
            imageUrl: asset?.type === AdCreativeAssetType.IMAGE ? asset?.source : ad.thumbnailUrl
          }}
          refAds={ads.map((ad) => ({
            ...ad,
            imageUrl: ad.thumbnailUrl
          }))}
        />
      )}
    </div>
  );
};
