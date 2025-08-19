import React, { useState } from 'react';
import {
  AdBreakdownModel,
  type AdBreakdownSpecsFilter
} from '#/packages/model/types/AdBreakdownModel';
import {
  DEFAULT_UPLIFT_DIMENSIONS,
  UPLIFT_METRICS,
  type UpliftDimension,
  type UpliftMetric
} from '../constants';
import { UpliftDimensionChips } from './UpliftDimensionChips';
import { UpliftDimensionSection } from './UpliftDimensionSection';
import { UpliftReportFilters } from './UpliftReportFilters';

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
  const [optimizeFor, setOptimizeFor] = useState<UpliftMetric>(UPLIFT_METRICS.CTR); // Default to CTR (uppercase)

  const isUpliftLoading = loading;

  return (
    <>
      <UpliftReportFilters
        model={model}
        loading={isUpliftLoading}
        adsAccountIds={adsAccountIds}
        onAdsAccountChange={(ids) => setAdsAccountIds(ids)}
        convertToCurrency={convertToCurrency}
        onConvertToCurrency={setConvertToCurrency}
        optimizeFor={optimizeFor}
        onOptimizeForChange={(metric) => setOptimizeFor(metric as UpliftMetric)}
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
            />
          ))}
        </div>
      </div>
    </>
  );
};
