import React from 'react';
import { Tooltip, TooltipProps } from '#/src/components/Tooltip';
import { pluralize } from '#/src/utils/pluralize';
import { Thumbnail } from './Thumbnail';

export type ChartTooltipProps = TooltipProps & {
  title?: string;
  adsCount?: number;
  thumbnailUrl?: string;
  children: React.ReactNode;
};

export const ChartTooltip: React.FC<ChartTooltipProps> = (props) => {
  const { title, thumbnailUrl, adsCount } = props;

  return (
    <Tooltip place={'right'} variant={'light'} {...props}>
      {props.isOpen ? (
        <div className={'flex flex-col gap-y-2 min-w-[180px] max-w-[240px]'}>
          <div className={'flex mb-2 gap-x-3'}>
            {thumbnailUrl && (
              <Thumbnail src={thumbnailUrl} width={48} height={48} className='w-12 h-12' />
            )}
            <div className={'truncate flex-1 flex flex-col justify-center pr-1'}>
              <h3 className={'truncate text-sm font-semibold break-all'}>{title}</h3>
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
