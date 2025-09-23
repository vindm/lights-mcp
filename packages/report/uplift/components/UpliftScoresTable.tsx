'use client';

import { QuestionMarkCircleIcon } from '@heroicons/react/24/outline';
import React, { useMemo, useState } from 'react';
import { Button, classNames, firstLetterUp } from '#/packages/ui';
import { ConfidenceLabel } from './ConfidenceLabel';
import { UpliftAdExamples } from './UpliftAdExamples';

type ScoreRow = {
  name: string;
  score: number;
  confidence?: 'HIGH_CONFIDENCE' | 'MEDIUM_CONFIDENCE' | 'LOW_CONFIDENCE' | string;
  ad_examples?: {
    adid: string;
    adname: string;
    thumbnailurl: string;
  }[];
};

export const UpliftScoresTable: React.FC<{
  rows: ScoreRow[];
  openMediaModal: (data: any) => void;
}> = ({ rows, openMediaModal }) => {
  const [showAll, setShowAll] = useState(false);
  const sorted = useMemo(() => {
    return [...(rows || [])].sort((a, b) => (b.score || 0) - (a.score || 0));
  }, [rows]);

  const displayedRows = showAll ? sorted : sorted.slice(0, 6);
  const hiddenCount = sorted.length - 6;

  return (
    <div className='rounded overflow-hidden mt-8'>
      <table className='w-full border rounded'>
        <thead>
          <tr
            className={classNames(
              'bg-neutral-50 text-sm border-b',
              '[&_>th]:text-left [&_>th]:px-4 [&_>th]:py-4 [&_>th]:font-medium [&_>th]:border-r [&_>th]:border-gray-200'
            )}
          >
            <th className='w-1/5'>Object</th>
            <th className='w-1/3'>
              <div className='flex justify-between w-full items-center'>
                <span>Predicted uplift</span>
                <Button
                  icon={QuestionMarkCircleIcon}
                  size={'sm'}
                  weight={'inline'}
                  color={'neutral'}
                  tip={`Predictive increase/decrease of your expected metric when a given category is included in your ads when compared to ads that do not include that category. Effect is multiplicative, e.g. 50% denotes an improvement of 50% (1.5 times), while -50% represents a decrease of 50% (0.5 times).`}
                />
              </div>
            </th>
            <th className='w-1/5'>
              <div className='flex justify-between w-full items-center'>
                <span>Confidence level</span>
                <Button
                  icon={QuestionMarkCircleIcon}
                  size={'sm'}
                  weight={'inline'}
                  color={'neutral'}
                  tip={`How confident we are on the results that our analysis is producing. High confidence results are highly likely to be significant, while low confidence results should be taken with caution. Confidence is a function of the data quality: how much data is available, how diverse is the data, etc.`}
                />
              </div>
            </th>
            <th className='w-1/4'>Featured ads</th>
          </tr>
        </thead>
        <tbody>
          {displayedRows.map((r, idx) => {
            const positive = r.score >= 0;
            const conf = (r.confidence || '').toString().toUpperCase();
            const leftPosition = positive ? 50 : Math.max(0, (r.score + 100) / 2);
            const barWidth = positive ? r.score / 2 : 50 - leftPosition;

            return (
              <tr key={idx} className='border-b last:border-0 hover:bg-neutral-25'>
                <td className='px-4 py-3 text-sm align-middle border-r border-gray-200 last:border-r-0'>
                  {firstLetterUp(r.name)}
                </td>
                <td className='px-4 py-3 align-middle border-r border-gray-200 last:border-r-0'>
                  <div className='flex items-center gap-3'>
                    <div className='w-[200px] relative'>
                      <div className='relative h-3 w-full'>
                        <div className='absolute left-1/2 -top-0.5 -bottom-0.5 w-px bg-gray-400 transform -translate-x-1/2 z-10'></div>

                        <div className='w-full h-3 bg-neutral-100 relative rounded-[4px] overflow-hidden'>
                          <div
                            className={classNames(
                              'absolute h-full',
                              positive ? 'bg-constructive-600' : 'bg-destructive-600',
                              positive ? 'rounded-r-[2px]' : 'rounded-l-[2px]'
                            )}
                            style={{
                              left: `${leftPosition}%`,
                              width: `${barWidth}%`
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <div
                      className={`text-xs text-left whitespace-nowrap ${positive ? 'text-constructive-600' : 'text-destructive-600'}`}
                    >
                      {positive ? '↑' : '↓'} {Math.round(Math.abs(r.score))}%{' '}
                      {positive ? 'uplift' : 'downlift'}
                    </div>
                  </div>
                </td>
                <td className='px-4 py-3 align-middle border-r border-gray-200 last:border-r-0'>
                  <ConfidenceLabel conf={conf} />
                </td>
                <td className='px-4 py-3 align-middle border-r border-gray-200 last:border-r-0'>
                  <div className='text-sm text-dark-700'>
                    <UpliftAdExamples
                      adExamples={r.ad_examples || []}
                      openMediaModal={openMediaModal}
                    />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Show more button */}
      {hiddenCount > 0 && (
        <Button
          color='primary'
          weight='inline'
          size={'xs'}
          onClick={() => setShowAll((showAll) => !showAll)}
          className='mt-6'
        >
          {showAll ? 'Show less' : `Show more (${hiddenCount})`}
        </Button>
      )}
    </div>
  );
};
