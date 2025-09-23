'use client';

import {
  ChevronDownIcon,
  ChevronRightIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { format } from 'date-fns';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useMemo, useState } from 'react';
import type { AdBreakdownSpecsFilter } from '#/packages/model/types/AdBreakdownModel';
import {
  type UpliftScoresRequest,
  useUpliftQuery
} from '#/packages/report/uplift/queries/useUpliftQuery';
import { Button } from '#/packages/ui';
import { UPLIFT_DIMENSION_OPTIONS, type UpliftDimension } from '../constants';
import { UpliftDimensionSectionSkeleton } from './UpliftDimensionSectionSkeleton';
import { UpliftDimensionSectionWithData } from './UpliftDimensionSectionWithData';

export const UpliftDimensionSection: React.FC<{
  adsAccountId: string;
  dimension: UpliftDimension;
  metric?: string;
  filters: AdBreakdownSpecsFilter[];
  timeRange: string;
  openMediaModal: (data: any) => void;
}> = ({ adsAccountId, dimension, metric, filters, timeRange, openMediaModal }) => {
  const [errorExpanded, setErrorExpanded] = useState(false); // Collapsed by default

  const params = useMemo<UpliftScoresRequest>(
    () => ({
      adsAccountId,
      metric,
      dimension,
      filters,
      currentDate: format(new Date(), 'yyyy-MM-dd'),
      timeRange
    }),
    [adsAccountId, metric, dimension, filters, timeRange]
  );

  const { data, isLoading, isFetching, isError, error } = useUpliftQuery(params);

  // Determine loading state based on status
  const isWaiting = data && data.status === 'WAITING_RESULTS';
  const loading = isLoading || isFetching || isWaiting;

  // Get human-readable dimension name
  const dimensionLabel =
    UPLIFT_DIMENSION_OPTIONS.find((opt) => opt.value === dimension)?.label || dimension;

  // Parse response status and data
  const responseStatus = useMemo(() => {
    if (!data) return { type: 'loading' as const };

    if (data.status === 'WAITING_RESULTS') {
      return { type: 'waiting' as const };
    }

    if (data.status === 'DONE') {
      if ('results' in data && data.results) {
        if (data.results.status === 'CORRECT') {
          return {
            type: 'success' as const,
            data: data.results
          };
        } else if (data.results.status === 'INTERNAL_ERROR') {
          return {
            type: 'error' as const,
            message: data.results.error_message
          };
        }
      }
    }

    return { type: 'unknown' as const };
  }, [data]);

  return (
    <div className='flex flex-col gap-3'>
      <AnimatePresence>
        {responseStatus.type === 'error' || isError ? (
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
                        {responseStatus.message || error?.response?.data?.trace || error?.message}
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
        />
      ) : null}

      {loading && (
        <UpliftDimensionSectionSkeleton dimensionLabel={dimensionLabel} metric={metric} />
      )}
    </div>
  );
};
