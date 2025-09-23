'use client';

import { ChevronDownIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useState } from 'react';
import { Button, classNames } from '#/packages/ui';
import { UpliftScoresTable } from './UpliftScoresTable';
import { UpliftScoresDoneSuccess } from '../../types';
import { UPLIFT_DIMENSION_OPTIONS } from '../constants';

export const UpliftDimensionSectionWithData: React.FC<{
  responseStatus: {
    data: UpliftScoresDoneSuccess['results'];
  };
  openMediaModal: (data: any) => void;
}> = ({ responseStatus, openMediaModal }) => {
  const [expanded, setExpanded] = useState(true);

  const isHighImpact = responseStatus.data.impact_score >= 66;
  const isMediumImpact = responseStatus.data.impact_score >= 33;
  const isLowImpact = responseStatus.data.impact_score < 33;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className='border rounded overflow-hidden'
    >
      <div
        className='flex items-center justify-between p-4 cursor-pointer bg-secondary-100 transition-colors border-b'
        onClick={() => setExpanded((prev) => !prev)}
      >
        <div className='flex items-center gap-2'>
          <Button
            size={'sm'}
            color={'neutral'}
            weight={'ghost'}
            noBorder
            icon={expanded ? ChevronDownIcon : ChevronRightIcon}
            onClick={(e) => {
              e.stopPropagation();
              setExpanded((prev) => !prev);
            }}
          />
          <div>
            <div className='text-xs text-gray-600'>Creative dimension:</div>
            <div className='ont-medium'>
              {UPLIFT_DIMENSION_OPTIONS.find(
                (opt) => opt.lowerCase === responseStatus.data.dimension
              )?.label || responseStatus.data.dimension}
            </div>
          </div>
        </div>
        <div className='flex items-start flex-col'>
          <div className='text-xs text-gray-600'>Impact score:</div>
          <div className='flex items-center gap-2'>
            <div className='font-medium'>
              {isHighImpact ? 'High' : isMediumImpact ? 'Medium' : 'Low'}
            </div>

            <div className='h-1.5 w-[90px] bg-neutral-100 rounded-[4px] relative overflow-hidden'>
              <div
                className={classNames('absolute h-full rounded-[4px]', {
                  'bg-destructive-600': isLowImpact,
                  'bg-callout-300': isMediumImpact,
                  'bg-constructive-600': isHighImpact
                })}
                style={{
                  width: `${responseStatus.data.impact_score}%`
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className='overflow-hidden'
          >
            <div className='p-6'>
              {responseStatus.data.summary?.headline && (
                <div className='text-lg mb-3 font-medium'>
                  {responseStatus.data.summary.headline}
                </div>
              )}
              {responseStatus.data.summary?.bulletpoints?.length && (
                <ul className='list-disc ml-5 text-sm space-y-1'>
                  {responseStatus.data.summary.bulletpoints.map((bp, i) => (
                    <li key={i}>{bp}</li>
                  ))}
                </ul>
              )}

              <UpliftScoresTable
                rows={responseStatus.data.scores || []}
                openMediaModal={openMediaModal}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
