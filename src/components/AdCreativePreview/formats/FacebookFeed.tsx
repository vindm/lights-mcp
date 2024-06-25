import React from 'react';
import { Button, Skeleton } from '#/packages/ui';
import type { AdCreative, AdCreativeAsset } from '#/src/types/AdCreative';
import { AdCreativeMedia } from '../AdCreativeMedia';

export const FacebookFeed: React.FC<{
  ad?: AdCreative;
  asset?: AdCreativeAsset;
  width: number;
  isLoading?: boolean;
  onLoad: () => void;
}> = (props) => {
  const { ad, asset, width, isLoading, onLoad } = props;
  const { title, body, landingPage, cta, ctaUrl = landingPage } = (ad || {}) as AdCreative;

  console.log({
    asset,
    isLoading
  });

  return (
    <div className={'w-full overflow-hidden rounded-lg shadow-xl bg-white'}>
      {body ? (
        <div className={'p-3 text-xs'}>
          <p>{body}</p>
        </div>
      ) : isLoading ? (
        <div className={'flex flex-col px-3 py-4 gap-y-2'}>
          <Skeleton size={'3xs'} wFull />
          <Skeleton size={'3xs'} width={'75%'} />
        </div>
      ) : null}

      {asset && width ? (
        <AdCreativeMedia width={width} asset={asset} onLoad={onLoad} />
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
            <Button size={'md'} color={'default'} href={ctaUrl} target={'_blank'}>
              {cta || 'Learn more'}
            </Button>
          ) : null}
        </div>
      ) : isLoading ? (
        <div className={'p-3 flex justify-between w-full'}>
          <Skeleton size={'3xs'} width={'50%'} />
          <Skeleton width={'80px'} />
        </div>
      ) : null}
    </div>
  );
};
