import { Skeleton } from '#/src/components/Skeleton/Skeleton';
import { Checkbox } from '#/src/components/visualizations/AdBreakdownTable/Checkbox';
import React from 'react';

export const CellSkeleton: React.FC<{
  isFirstCell: boolean;
  includeThumbnail: boolean;
}> = (props) => {
  const { isFirstCell, includeThumbnail } = props;

  return isFirstCell ? (
    <div className={'flex flex-1 px-2 py-2 w-full items-center gap-x-2'}>
      <Skeleton className={'mx-1'}>
        <Checkbox />
      </Skeleton>
      {includeThumbnail ? <Skeleton size={'xlg'} className={'w-12'} /> : null}
      <div className={'flex flex-col flex-1 gap-y-2'}>
        <Skeleton width={'75%'} size={'2xs'} className={'max-w-xs'} />
        <Skeleton width={'50%'} size={'2xs'} className={'max-w-[40px]'} />
      </div>
    </div>
  ) : (
    <div className={'flex h-full items-center px-2 py-2'}>
      <Skeleton width={'50%'} size={'2xs'} />
    </div>
  );
};
