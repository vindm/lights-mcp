import React, { useCallback, useEffect, useState } from 'react';
import { AdCreativesModal } from '#/packages/ad-creative/components/AdCreativesModal';
import {
  AdBreakdownModel,
  type AdBreakdownSpecsFilter
} from '#/packages/model/types/AdBreakdownModel';
import { DEFAULT_UPLIFT_DIMENSIONS, type UpliftDimension } from '../constants';
import { UpliftDimensionChips } from './UpliftDimensionChips';
import { UpliftDimensionSection } from './UpliftDimensionSection';
import { UpliftReportFilters } from './UpliftReportFilters';
import { useUpliftMetricsQuery } from '../queries/useUpliftMetricsQuery';

export const UpliftReport: React.FC<{ model: AdBreakdownModel; loading: boolean }> = ({
  model,
  loading
}) => {
  const initialAdsAccountIds =
    model.modelData.config.adsAccountIds || model.adsAccounts?.map((a) => a.id) || [];
  const [adsAccountIds, setAdsAccountIds] = useState<string[]>(initialAdsAccountIds);
  const [convertToCurrency, setConvertToCurrency] = useState<string | undefined>(
    model.modelData.config.convertToCurrency || model.adsAccounts?.[0]?.currency
  );
  const [filters, setFilters] = useState<AdBreakdownSpecsFilter[]>(
    (model.modelData.config.filters as AdBreakdownSpecsFilter[]) || []
  );
  const [timeRange, setTimeRange] = useState<
    'LAST_THREE_MONTHS' | 'LAST_TWO_MONTHS' | 'LAST_MONTH'
  >('LAST_MONTH');
  const [dimensions, setDimensions] = useState<UpliftDimension[]>(DEFAULT_UPLIFT_DIMENSIONS);
  const { data: upliftMetrics } = useUpliftMetricsQuery({ adsAccountId: adsAccountIds[0] });
  const [optimizeFor, setOptimizeFor] = useState<string>();
  const [isMediaModalShown, setIsMediaModalShown] = useState(false);
  const [mediaModalData, setMediaModalData] = useState<any>(null);

  const openMediaModal = useCallback((data: any) => {
    setMediaModalData(data);
    setIsMediaModalShown(true);
  }, []);
  const hideCreativeModal = useCallback(() => setIsMediaModalShown(false), []);

  useEffect(() => {
    if (upliftMetrics?.[0]?.propertyName && !optimizeFor) {
      setOptimizeFor(upliftMetrics?.[0]?.propertyName);
    }
  }, [upliftMetrics, optimizeFor]);

  const isUpliftLoading = loading;

  return (
    <>
      <UpliftReportFilters
        model={model}
        upliftMetrics={upliftMetrics}
        loading={isUpliftLoading}
        adsAccountIds={adsAccountIds}
        onAdsAccountChange={(ids) => setAdsAccountIds(ids)}
        convertToCurrency={convertToCurrency}
        onConvertToCurrency={setConvertToCurrency}
        optimizeFor={optimizeFor}
        onOptimizeForChange={(metric) => setOptimizeFor(metric)}
        filters={filters}
        onAddFilter={(filter) => setFilters((prev) => (filter ? [...prev, filter] : [...prev]))}
        onValuedFilterChange={(index, filter) =>
          setFilters((prev) => prev.map((f, i) => (i === index ? (filter ? filter : f) : f)))
        }
        timeRange={timeRange}
        onTimeRangeChange={(range) => setTimeRange(range)}
      />
      <div className='mt-4 flex flex-col gap-4'>
        <UpliftDimensionChips
          selected={dimensions}
          onAdd={(d) => setDimensions((prev) => (prev.includes(d) ? prev : [...prev, d]))}
          onRemove={(d) => setDimensions((prev) => prev.filter((x) => x !== d))}
          onReorder={(reorderedDimensions) => setDimensions(reorderedDimensions)}
        />

        <div className='flex flex-col gap-6'>
          {dimensions.map((d) => (
            <UpliftDimensionSection
              key={d}
              adsAccountId={(adsAccountIds || [])[0] || ''}
              dimension={d}
              metric={optimizeFor}
              filters={filters}
              timeRange={timeRange}
              openMediaModal={openMediaModal}
            />
          ))}
        </div>
      </div>

      <AdCreativesModal
        key={'adName'}
        model={model}
        show={Boolean(isMediaModalShown && adsAccountIds?.length)}
        adBreakdownData={mediaModalData}
        onClose={hideCreativeModal}
      />
    </>
  );
};
