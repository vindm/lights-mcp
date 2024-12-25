import { ChatBubbleOvalLeftEllipsisIcon, HeartIcon } from '@heroicons/react/24/solid';
import React from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Badge, Button, Skeleton } from '#/packages/ui';
import { TikTokShareIconSvg } from '#/packages/ui/src/icons/TikTokShareIcon';
import type { AdCreative, AdCreativeAsset } from '#/src/types/AdCreative';
import { AdCreativeMedia } from '../AdCreativeMedia';

const ReactionIcon: React.FC<{ indicator?: number; Icon: any }> = ({ indicator, Icon }) =>
  indicator ? (
    <div className={'flex items-center flex-col'}>
      <Icon className={'w-3/4 mb-1 opacity-80'} />
      <span>{indicator}</span>
    </div>
  ) : null;

export const TikTokFeed: React.FC<{
  ad?: AdCreative;
  asset?: AdCreativeAsset;
  width: number;
  isLoading?: boolean;
  onLoad: () => void;
  adsAccountName: AdsAccount['adsAccountName'];
}> = (props) => {
  const { ad, asset, width, isLoading, onLoad, adsAccountName } = props;
  const { body, callToActionType, likes, comments, shares } = (ad || {}) as AdCreative;

  return (
    <div className={'w-full overflow-hidden rounded-lg shadow-xl bg-white relative'}>
      {asset && width ? (
        <AdCreativeMedia width={width} asset={asset} onLoad={onLoad} />
      ) : (
        <div className={'w-full aspect-square flex justify-center items-center border-t border-b'}>
          {isLoading || !width ? null : (
            <span className={'text-gray-500 text-xs'}>Asset not longer available</span>
          )}
        </div>
      )}

      <div className='absolute bottom-0 pb-7 w-full text-white bg-gradient-to-t from-black/70 from-50% to-transparent flex flex-row'>
        <div className='flex flex-col justify-end'>
          <div className={'p-3 pb-0 text-xs font-medium'}>
            <span>{adsAccountName}</span>
          </div>
          {body ? (
            <div className={'p-3 pt-2 text-xs'}>
              <p>{body}</p>
            </div>
          ) : isLoading ? (
            <div className={'flex flex-col px-3 py-4 gap-y-2'}>
              <Skeleton size={'3xs'} wFull />
              <Skeleton size={'3xs'} width={'75%'} />
            </div>
          ) : null}
          <Badge className='m-3 mt-0 text-[10px] bg-slate-50/25 border-none tracking-wide font-medium'>
            Sponsored
          </Badge>
          {callToActionType ? (
            <div className={'px-3 pt-1 text-xs flex justify-between w-full'}>
              <Button
                size={'md'}
                color={'secondary'}
                target={'_blank'}
                wFull
                justify='center'
                className='bg-pink-500 hover:bg-pink-600 border-none py-3'
              >
                Learn more
              </Button>
            </div>
          ) : isLoading ? (
            <div className={'p-3 flex justify-between w-full'}>
              <Skeleton size={'3xs'} width={'50%'} />
              <Skeleton width={'80px'} />
            </div>
          ) : null}
        </div>

        {likes || comments || shares ? (
          <div
            className={'w-20 px-2 text-center items-center text-xs font-medium flex gap-2 flex-col'}
          >
            <ReactionIcon indicator={likes} Icon={HeartIcon} />
            <ReactionIcon indicator={comments} Icon={ChatBubbleOvalLeftEllipsisIcon} />
            <ReactionIcon indicator={shares} Icon={TikTokShareIconSvg} />
          </div>
        ) : null}
      </div>
    </div>
  );
};
