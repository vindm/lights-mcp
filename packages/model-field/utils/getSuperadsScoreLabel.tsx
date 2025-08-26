import React from 'react';
import { Tooltip, classNames } from '#/packages/ui';

const SuperadsScoreWithTooltip: React.FC = () => {
  return (
    <>
      <span data-tooltip-id={`superads-score-none`}>None</span>
      <Tooltip
        id={`superads-score-none`}
        content={`There's insufficient impressions to build this score`}
        place='top'
        positionStrategy='fixed'
        className='!py-1'
      />
    </>
  );
};

export const getSuperadsScoreLabel = (
  _value: string | number | null | undefined,
  rawValue = false
) => {
  if (_value === null || _value === undefined || _value === '') {
    return <SuperadsScoreWithTooltip />;
  }

  const value = Math.round(Number(_value));

  if (rawValue) {
    return value;
  }

  if (isNaN(value)) {
    return <SuperadsScoreWithTooltip />;
  }

  const redZone = value < 20;
  const yellowZone = value >= 20 && value < 50;
  const lightGreenZone = value >= 50 && value < 75;
  const darkGreenZone = value >= 75;

  return (
    <div className='flex items-center gap-x-1'>
      <div className='w-[52px] h-[6px] bg-neutral-100 rounded-full'>
        <div
          className={classNames('h-full rounded-full', {
            'bg-destructive-600': redZone,
            'bg-callout-300': yellowZone,
            'bg-constructive-500': lightGreenZone,
            'bg-constructive-600': darkGreenZone
          })}
          style={{ width: `${value}%` }}
        ></div>
      </div>
      <div className='w-6 text-right text-nowrap'>
        <span className='font-semibold'>{value}</span>
      </div>
    </div>
  );
};
