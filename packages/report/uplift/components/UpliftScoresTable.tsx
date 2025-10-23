'use client';

import { QuestionMarkCircleIcon } from '@heroicons/react/24/outline';
import React, { useMemo, useState } from 'react';
import { Button, classNames, firstLetterUp } from '#/packages/ui';

type ScoreRow = {
  name: string;
  score: number;
  groupSize: number;
  impressions: number;
  spend: number;
};

export const UpliftScoresTable: React.FC<{
  rows: ScoreRow[];
  openMediaModal?: (data: any) => void;
}> = ({ rows }) => {
  const [showAll, setShowAll] = useState(false);
  const sorted = useMemo(() => {
    return [...(rows || [])].sort((a, b) => (b.score || 0) - (a.score || 0));
  }, [rows]);

  const displayedRows = showAll ? sorted : sorted.slice(0, 6);
  const hiddenCount = sorted.length - 6;

  return (
    <div className='rounded overflow-hidden mt-8'>
      <div className='overflow-x-auto'>
        <table className='w-full border rounded min-w-[800px]'>
          <thead>
            <tr
              className={classNames(
                'bg-neutral-50 text-sm border-b',
                '[&_>th]:text-left [&_>th]:px-4 [&_>th]:py-4 [&_>th]:font-medium [&_>th]:border-r [&_>th]:border-gray-200'
              )}
            >
              <th className='max-w-[300px] w-[300px]'>Category</th>
              <th className='w-[200px]'>
                <div className='flex justify-between w-full items-center'>
                  <span>Score</span>
                  <Button
                    icon={QuestionMarkCircleIcon}
                    size={'sm'}
                    weight={'inline'}
                    color={'neutral'}
                    tip={`Percentile score showing how this category performs relative to others. Higher scores indicate better performance.`}
                  />
                </div>
              </th>
              <th className='w-[120px]'>Group Size</th>
              <th className='w-[140px]'>Impressions</th>
              <th className='w-[120px]'>Spend</th>
            </tr>
          </thead>
          <tbody>
            {displayedRows.map((r, idx) => {
              const isHighScore = r.score >= 66;
              const isMediumScore = r.score >= 50;

              return (
                <tr key={idx} className='border-b last:border-0 hover:bg-neutral-25'>
                  <td className='px-4 py-3 text-sm align-middle border-r border-gray-200 last:border-r-0 max-w-[300px]'>
                    <div className='truncate' title={firstLetterUp(r.name)}>
                      {firstLetterUp(r.name)}
                    </div>
                  </td>
                  <td className='px-4 py-3 align-middle border-r border-gray-200 last:border-r-0'>
                    <div className='flex items-center gap-3'>
                      <div className='w-[100px] h-3 bg-neutral-100 relative rounded-[4px] overflow-hidden'>
                        <div
                          className={classNames('absolute h-full rounded-[4px]', {
                            'bg-destructive-600': !isMediumScore,
                            'bg-callout-300': isMediumScore && !isHighScore,
                            'bg-constructive-600': isHighScore
                          })}
                          style={{
                            width: `${r.score}%`
                          }}
                        ></div>
                      </div>
                      <span className='text-xs font-medium'>{r.score.toFixed(1)}</span>
                    </div>
                  </td>
                  <td className='px-4 py-3 text-sm align-middle border-r border-gray-200 last:border-r-0'>
                    {r.groupSize}
                  </td>
                  <td className='px-4 py-3 text-sm align-middle border-r border-gray-200 last:border-r-0'>
                    {r.impressions.toLocaleString()}
                  </td>
                  <td className='px-4 py-3 text-sm align-middle border-r border-gray-200 last:border-r-0'>
                    $
                    {r.spend.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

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
