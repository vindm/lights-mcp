import React from 'react';
import { Skeleton } from '#/src/components/Skeleton/Skeleton';
import { AdCreativeAsset } from '#/src/components/AdCreative/AdCreativeAsset';
import { Button } from '#/src/components/Button';

export const FacebookFeed: React.FC<{
  title?: string;
  body?: string;
  cta?: string;
  ctaUrl?: string;
  width: number;
  asset: {
    id: string;
    type: string;
    source: string;
    embedHtml?: string;
    width: number;
    height: number;
  };
  isLoading?: boolean;
  onLoad: () => void;
}> = (props) => {
  const { title, body, cta, ctaUrl, asset, width, isLoading, onLoad } = props;

  return (
    <div className={'w-full overflow-hidden rounded-lg shadow-lg bg-white'}>
      {body ? (
        <div className={'p-3 text-xs'}>
          <p>{body}</p>
        </div>
      ) : isLoading ? (
        <div className={'flex flex-col px-3 py-4 gap-y-2'}>
          <Skeleton wFull className={'h-3'} />
          <Skeleton className={'w-3/4 h-3'} />
        </div>
      ) : null}

      {asset && width ? (
        <AdCreativeAsset width={width} asset={asset} onLoad={onLoad} />
      ) : (
        <div className={'w-full aspect-square flex justify-center items-center border-t border-b'}>
          {isLoading || !width ? null : (
            <span className={'text-gray-500 text-xs'}>Asset not longer available</span>
          )}
        </div>
      )}

      {title || ctaUrl ? (
        <div className={'p-3 text-xs flex justify-between w-full'}>
          <p className={'font-medium'}>{title}</p>
          {ctaUrl ? (
            <Button size={'md'} color={'default'} component={'a'} href={ctaUrl} target={'_blank'}>
              {cta || 'Learn more'}
            </Button>
          ) : null}
        </div>
      ) : isLoading ? (
        <div className={'p-3 flex justify-between w-full'}>
          <Skeleton className={'w-1/2 h-3'} />
          <Skeleton className={'w-20 h-8'} />
        </div>
      ) : null}
    </div>
  );
};
