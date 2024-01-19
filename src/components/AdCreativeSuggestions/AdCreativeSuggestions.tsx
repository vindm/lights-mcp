import React, { useMemo, useRef } from 'react';
import { classNames, MenuKey } from '#/packages/ui';
import type { ModelFields } from '#/src/api/datamodel';
import type { AdCreative, AdCreativeAsset } from '#/src/types/AdCreative';
import type { AdBreakdownModelValue } from '#/src/hooks/AdBreakdownModel';
import { MetricsDropdown } from '#/src/components/metrics/MetricsDropdown';
import { useAdsCreativesForSuggestions } from './useAdsCreativesForSuggestions';
import { useOptimizationMetrics } from './useOptimizationMetrics';
import { Result } from './Result';

export const AdCreativeSuggestions: React.FC<{
  ad: AdCreative;
  asset?: AdCreativeAsset;
  modelData: AdBreakdownModelValue;
  isAssetsLoading?: boolean;
}> = (props) => {
  const { ad, asset, isAssetsLoading, modelData } = props;

  const barRef = useRef<HTMLDivElement>(null);

  const { metric, setMetric, selectedField, measurementOptions } = useOptimizationMetrics({
    modelData,
    asset
  });

  const sort = useMemo(
    () => (metric ? [{ field: metric, direction: 'DESC' }] : undefined),
    [metric]
  );

  const { ads, isFetching: isAdsFetching } = useAdsCreativesForSuggestions({
    sort,
    modelData,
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
          onAction={(val) => setMetric(val as ModelFields['propertyName'])}
        />
      </div>

      {isAssetsLoading ? null : (
        <Result
          isLoading={isAdsFetching}
          metric={metric}
          modelData={modelData}
          ad={{ ...ad, imageUrl: asset?.source }}
          refAds={ads.map((ad) => ({
            ...ad,
            imageUrl: ad.thumbnailUrl
          }))}
        />
      )}
    </div>
  );
};
