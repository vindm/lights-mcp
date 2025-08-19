'use client';

import React from 'react';
import { Badge } from '#/packages/ui';
import { UPLIFT_DIMENSION_OPTIONS } from '../constants';

type UpliftSummary = {
  headline?: string;
  bulletpoints?: string[];
};

export const UpliftReportSummary: React.FC<{
  summary?: UpliftSummary;
  impactScore?: number | null;
  dimensionLabel?: string;
}> = ({ summary, impactScore, dimensionLabel }) => {
  const score = typeof impactScore === 'number' ? Math.max(0, Math.min(100, impactScore)) : 0;

  const impactText = useMemo(() => {
    if (typeof score !== 'number') return '';
    if (score >= 66) return 'High';
    if (score >= 33) return 'Medium';
    return 'Low';
  }, [score]);

  return (
    <div className='flex flex-col gap-4'>
      {summary?.headline || (summary?.bulletpoints && summary?.bulletpoints.length) ? (
        <div>
          <div className='text-dark-900 font-semibold mb-2'>Key takeaways:</div>
          {summary?.headline ? (
            <div className='text-sm text-dark-800 mb-2'>{summary.headline}</div>
          ) : null}
          {summary?.bulletpoints?.length ? (
            <ul className='list-disc ml-5 text-sm text-dark-800'>
              {summary.bulletpoints.map((bp, i) => (
                <li key={i} className='mb-1'>
                  {bp}
                </li>
              ))}
            </ul>
          ) : null}

          {/* Add dimension label at the end of summary as in design */}
          <div className='mt-4 flex items-center justify-between'>
            <div className='text-gray-600 text-sm'>
              Creative dimension:{' '}
              <span className='font-medium'>
                {UPLIFT_DIMENSION_OPTIONS.find((opt) => opt.value === dimensionLabel)?.label ||
                  dimensionLabel}
              </span>
            </div>
            <div className='flex items-center gap-2'>
              <div className='text-gray-600 text-sm'>Impact score:</div>
              <Badge color={score >= 66 ? 'constructive' : score >= 33 ? 'info' : 'neutral'}>
                {impactText}
              </Badge>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
