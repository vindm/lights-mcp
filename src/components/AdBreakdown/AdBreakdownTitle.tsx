import React from 'react';
import { Breakdown } from '#/src/types/Breakdown';
import { breakdownLabels } from '#/src/constants/BreakdownLabels';
import { pluralize } from '#/src/utils/pluralize';

export const AdBreakdownTitle: React.FC<{
  data: any;
  breakdown: Breakdown;
}> = (props) => {
  const { data, breakdown } = props;

  return (
    // <div className={'flex- flex-col truncate'}>
    //   <div>
    //     <span className={'text-gray-500'}>
    //       {breakdownLabels[modelValue.breakdown]}:{' '}
    //     </span>
    //     <span>{mediaModalData?.[modelValue.breakdown]}</span>{' '}
    //   </div>
    //   <span className={'font-normal text-xs text-gray-500'}>
    //     {mediaModalData?.countAdId} {pluralize(mediaModalData?.countAdId, 'ad')}
    //   </span>
    // </div>
    <div className={'flex flex-col flex-1 truncate gap-y-0.5'}>
      <span className={'truncate'}>{data?.[breakdown]}</span>
      <span className={'font-normal text-xs text-gray-500'}>
        {breakdownLabels[breakdown]}
        {data?.countAdId > 1 ? (
          <span>
            {' | '}
            {data?.countAdId} {pluralize(data?.countAdId, 'ad')}
          </span>
        ) : null}
      </span>
      {/*<span className={'text-xs text-gray-500'}>*/}
      {/*  {mediaModalData?.countAdId} {pluralize(mediaModalData?.countAdId, 'ad')}{' '}*/}
      {/*  grouped by {breakdownLabels[modelValue.breakdown].toLowerCase()*/}
      {/*}*/}
      {/*</span>*/}
      {/*<span className={'text-sm text-gray-500'}>*/}
      {/*  {mediaModalData?.countAdId} {pluralize(mediaModalData?.countAdId, 'ad')}*/}
      {/*</span>*/}
    </div>
  );
};
