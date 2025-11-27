'use client';

import { ChevronDownIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Button, Tooltip, classNames } from '#/packages/ui';
import { UpliftScoresTable } from './UpliftScoresTable';
import { UpliftScoresResponse } from '../../types';

export const UpliftDimensionSectionWithData: React.FC<{
  responseStatus: {
    data: UpliftScoresResponse;
  };
  openMediaModal?: (data: any) => void;
  adsAccountIds?: AdsAccount['id'][];
}> = ({ responseStatus, adsAccountIds }) => {
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const [expanded, setExpanded] = useState(true);

  const impactScorePercent = Number((responseStatus.data.impactScore * 100).toFixed(2));
  const isHighImpact = impactScorePercent >= 66;
  const isMediumImpact = impactScorePercent >= 33;
  const isLowImpact = impactScorePercent < 33;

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
            <div className='font-medium'>
              {modelFieldsMap?.get(responseStatus.data.dimension)?.name}
            </div>
          </div>
        </div>
        <div className='flex items-start flex-col'>
          <div className='text-xs text-gray-600'>Impact score:</div>
          <div
            className='flex items-center gap-2'
            data-tooltip-id={'impact-score-tooltip' + responseStatus.data.dimension}
          >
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
                  width: `${impactScorePercent}%`
                }}
              ></div>
            </div>
          </div>

          <Tooltip id={'impact-score-tooltip' + responseStatus.data.dimension}>
            {impactScorePercent}%
          </Tooltip>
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
              <UpliftScoresTable rows={responseStatus.data.scores || []} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
