'use client';

import {
  ChevronDownIcon,
  ChevronRightIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useEffect, useMemo, useState } from 'react';
import type {
  AdBreakdownSpecsFilter,
  AdBreakdownSpecsPeriod
} from '#/packages/model/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import {
  type UpliftScoresRequest,
  useUpliftQuery
} from '#/packages/report/uplift/queries/useUpliftQuery';
import { Button } from '#/packages/ui';
import { UpliftDimensionSectionSkeleton } from './UpliftDimensionSectionSkeleton';
import { UpliftDimensionSectionWithData } from './UpliftDimensionSectionWithData';

export const UpliftDimensionSection: React.FC<{
  adsAccountId: string;
  dimension: string;
  metric?: string;
  filters: AdBreakdownSpecsFilter[];
  period: AdBreakdownSpecsPeriod | null;
  timeRangeType: TIME_RANGE_TYPE;
  openMediaModal: (data: any) => void;
  onImpactScoreUpdate?: (dimension: string, impactScore: number) => void;
}> = ({
  adsAccountId,
  dimension,
  metric,
  filters,
  period,
  openMediaModal,
  onImpactScoreUpdate
}) => {
  const [errorExpanded, setErrorExpanded] = useState(false);

  const params = useMemo<UpliftScoresRequest | null>(() => {
    if (!metric || !period) return null;

    const startDate = typeof period.start === 'string' ? period.start : period.start.toString();
    const endDate = typeof period.end === 'string' ? period.end : period.end.toString();

    return {
      adsAccountId,
      optimisationTarget: metric,
      registeredDimensions: [dimension],
      dateRange: {
        start: startDate,
        end: endDate
      },
      filters: filters as unknown[]
    };
  }, [adsAccountId, metric, dimension, filters, period]);

  const { data, isLoading, isFetching, isError, error } = useUpliftQuery(params!);

  const loading = isLoading || isFetching;

  const responseStatus = useMemo(() => {
    if (!data) return { type: 'loading' as const };

    return {
      type: 'success' as const,
      data
    };
  }, [data]);

  useEffect(() => {
    if (data?.impactScore !== undefined && onImpactScoreUpdate) {
      onImpactScoreUpdate(dimension, data.impactScore);
    }
  }, [data?.impactScore, dimension, onImpactScoreUpdate]);

  return (
    <div className='flex flex-col gap-3'>
      <AnimatePresence>
        {isError ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className='bg-red-50 border border-red-200 rounded-lg overflow-hidden'
          >
            <div
              className='flex items-center justify-between p-4 cursor-pointer hover:bg-red-100 transition-colors'
              onClick={() => setErrorExpanded(!errorExpanded)}
            >
              <div className='flex items-center'>
                <ExclamationTriangleIcon className='h-5 w-5 text-red-400' />
                <h3 className='ml-3 text-sm font-medium text-red-800'>Query Error</h3>
              </div>
              <Button
                size={'sm'}
                color={'neutral'}
                weight={'ghost'}
                noBorder
                icon={errorExpanded ? ChevronDownIcon : ChevronRightIcon}
                onClick={(e) => {
                  e.stopPropagation();
                  setErrorExpanded(!errorExpanded);
                }}
              />
            </div>
            <AnimatePresence>
              {errorExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className='overflow-hidden'
                >
                  <div className='px-4 pb-4'>
                    <div className='text-sm text-red-700'>
                      <pre className='whitespace-pre-wrap font-mono text-xs bg-red-100 p-2 rounded'>
                        {(error?.response?.data as any)?.trace || error?.message}
                      </pre>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {responseStatus.type === 'success' && responseStatus.data && !loading ? (
        <UpliftDimensionSectionWithData
          responseStatus={responseStatus}
          openMediaModal={openMediaModal}
          adsAccountIds={[adsAccountId]}
        />
      ) : null}

      {loading && (
        <UpliftDimensionSectionSkeleton dimensionLabel={dimension} metric={metric || ''} />
      )}
    </div>
  );
};
