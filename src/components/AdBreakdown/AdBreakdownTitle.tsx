import React from 'react';
import { Breakdown } from '#/src/types/Breakdown';
import { breakdownLabels } from '#/src/constants/breakdown';
import { getAdBreakdownItemsCountLabel } from './getAdBreakdownItemsCountLabel';

export const AdBreakdownTitle: React.FC<{
  data: any;
  breakdown: Breakdown;
}> = (props) => {
  const { data, breakdown } = props;

  return (
    <div className={'flex flex-col flex-1 truncate gap-y-0.5'}>
      <span className={'truncate'}>{data?.[breakdown] || data.breakDown}</span>
      <span className={'font-normal text-xs text-gray-500'}>
        {breakdownLabels[breakdown]}
        {data?.countAdId > 1 ? (
          <span>
            {' | '}
            {getAdBreakdownItemsCountLabel(data)}
          </span>
        ) : null}
      </span>
    </div>
  );
};
