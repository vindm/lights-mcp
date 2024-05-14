import React from 'react';
import { Tooltip, TooltipProps, pluralize } from '#/packages/ui';
import { Breakdown } from '#/src/types/Breakdown';
import { AdsAccount } from '#/src/types/Workspace';
import { Thumbnail } from '../Thumbnail';

export type ChartTooltipProps = TooltipProps & {
  breakDown: Breakdown;
  adsCount?: number;
  thumbnailUrl?: string;
  includeThumbnail?: boolean;
  children: React.ReactNode;
};

export const ChartTooltip: React.FC<ChartTooltipProps> = (props) => {
  const { breakDown, thumbnailUrl, adsCount, includeThumbnail } = props;

  return (
    <Tooltip place={'right'} variant={'light'} {...props}>
      {props.isOpen ? (
        <div className={'flex flex-col gap-y-2 min-w-[180px] max-w-[240px]'}>
          <div className={'flex mb-2 gap-x-3'}>
            {includeThumbnail ? (
              <Thumbnail src={thumbnailUrl} width={48} height={48} className='w-12 h-12 rounded' />
            ) : null}
            <div className={'truncate flex-1 flex flex-col justify-center pr-1'}>
              <h3 className={'truncate text-sm font-semibold'}>{breakDown}</h3>
              {adsCount ? (
                <span className='text-gray-500'>
                  {adsCount} {pluralize(adsCount, 'ad')}
                </span>
              ) : null}
            </div>
          </div>
          {props.children}
        </div>
      ) : null}
    </Tooltip>
  );
};
