import { parseDate } from '@internationalized/date';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AdCreativesModal } from '#/packages/ad-creative/components/AdCreativesModal';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import {
  AdBreakdownModel,
  type AdBreakdownSpecsFilter,
  type AdBreakdownSpecsPeriod
} from '#/packages/model/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { Breakdown } from '#/packages/model-field';
import { BreakdownControl } from '#/src/components/filters/breakdown/BreakdownControl';
import type {
  DateRangeFilterValue,
  DateRangeFilterValueOnChange
} from '#/src/components/filters/date-range/types';
import { createPeriodFromRangeType } from '#/src/utils/date/createPeriodFromRangeType';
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
  const [period, setPeriod] = useState<AdBreakdownSpecsPeriod | null>(
    createPeriodFromRangeType(TIME_RANGE_TYPE.LAST_30_DAYS)
  );
  const [timeRangeType, setTimeRangeType] = useState<TIME_RANGE_TYPE>(TIME_RANGE_TYPE.LAST_30_DAYS);

  const dateRange = useMemo<DateRangeFilterValue>(() => {
    if (!period) {
      return {
        period: null,
        timeRangeType
      };
    }

    const calendarDatePeriod = {
      start: typeof period.start === 'string' ? parseDate(period.start) : period.start,
      end: typeof period.end === 'string' ? parseDate(period.end) : period.end
    } as unknown as DateRangeFilterValue['period'];

    return {
      period: calendarDatePeriod,
      timeRangeType
    };
  }, [period, timeRangeType]);

  const handleDateRangeChange = useCallback<DateRangeFilterValueOnChange>(
    (newPeriod, newTimeRangeType) => {
      setPeriod(newPeriod);
      setTimeRangeType(newTimeRangeType);
    },
    []
  );

  const [dimensions, setDimensions] = useState<Breakdown[]>([
    Breakdown.CAMPAIGN_NAME,
    Breakdown.AI_EMOTION
  ]);
  const [dimensionScores, setDimensionScores] = useState<Record<string, number>>({});
  const { data: upliftMetrics } = useUpliftMetricsQuery({ adsAccountId: adsAccountIds[0] });
  const [optimizeFor, setOptimizeFor] = useState<string>();
  const [isMediaModalShown, setIsMediaModalShown] = useState(false);
  const [mediaModalData, setMediaModalData] = useState<unknown>(null);

  const openMediaModal = useCallback((data: unknown) => {
    setMediaModalData(data);
    setIsMediaModalShown(true);
  }, []);
  const hideCreativeModal = useCallback(() => setIsMediaModalShown(false), []);

  const handleImpactScoreUpdate = useCallback((dimension: string, impactScore: number) => {
    setDimensionScores((prev) => ({
      ...prev,
      [dimension]: impactScore
    }));
  }, []);

  const handleBreakdownsChange = useCallback(
    (newBreakdowns: (Breakdown | Partial<CustomDimension>)[]) => {
      setDimensions(newBreakdowns as Breakdown[]);
      setDimensionScores({});
    },
    []
  );

  useEffect(() => {
    if (upliftMetrics?.[0]?.name && !optimizeFor) {
      setOptimizeFor(upliftMetrics?.[0]?.name);
    }
  }, [upliftMetrics, optimizeFor]);

  const sortedDimensions = useMemo(() => {
    const scoresCount = Object.keys(dimensionScores).length;
    if (scoresCount === 0) {
      return dimensions;
    }

    return [...dimensions].sort((a, b) => {
      const hasScoreA = dimensionScores[a] !== undefined;
      const hasScoreB = dimensionScores[b] !== undefined;

      if (hasScoreA && !hasScoreB) return -1;
      if (!hasScoreA && hasScoreB) return 1;
      if (!hasScoreA && !hasScoreB) {
        return dimensions.indexOf(a) - dimensions.indexOf(b);
      }

      const scoreA = dimensionScores[a];
      const scoreB = dimensionScores[b];
      if (scoreB !== scoreA) {
        return scoreB - scoreA;
      }
      return dimensions.indexOf(a) - dimensions.indexOf(b);
    });
  }, [dimensions, dimensionScores]);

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
        dateRange={dateRange}
        onDateRangeChange={handleDateRangeChange}
      />
      <div className='mt-4 flex flex-col gap-4'>
        <BreakdownControl
          value={dimensions}
          adsAccounts={model.adsAccounts}
          adsAccountIds={adsAccountIds}
          columns={model.modelData.columns}
          contentItemId={model.id}
          loading={isUpliftLoading}
          onChange={handleBreakdownsChange}
        />

        <div className='flex flex-col gap-6 mb-8'>
          {sortedDimensions.map((d) => (
            <UpliftDimensionSection
              key={d}
              adsAccountId={(adsAccountIds || [])[0] || ''}
              dimension={d}
              metric={optimizeFor}
              filters={filters}
              period={period}
              timeRangeType={timeRangeType}
              openMediaModal={openMediaModal}
              onImpactScoreUpdate={handleImpactScoreUpdate}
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
