import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import type { AdCreative, AdCreativeAsset } from '#/packages/ad-creative/types/AdCreative';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { AvatarInitials, classNames } from '#/packages/ui';
import { LinkedInLikesIcon } from '#/packages/ui/src/icons/LinkedInLikesIcon';
import { AdCreativeMedia } from '../AdCreativeMedia';

export const LinkedInFeed: React.FC<{
  ad?: AdCreative;
  assets?: AdCreativeAsset[];
  width: number;
  isLoading?: boolean;
  onLoad: () => void;
  adsAccountName: AdsAccount['adsAccountName'];
}> = (props) => {
  const { ad, assets, width, isLoading, onLoad, adsAccountName } = props;
  const { likes = 0, comments = 0, shares = 0 } = (ad || {}) as AdCreative;
  const asset = assets?.[0];

  return (
    <div key={asset?.id} className={'w-full overflow-hidden rounded-lg shadow-xl bg-white'}>
      {adsAccountName ? (
        <div className={'flex gap-3 p-3 items-center'}>
          <AvatarInitials
            size={'lg'}
            className={'text-secondary-950 border'}
            name={adsAccountName}
          />
          <div className={'flex flex-col justify-center gap-1'}>
            <div className={'flex gap-1 items-center leading-4'}>
              <span className={'text-sm font-medium leading-4'}>{adsAccountName}</span>{' '}
            </div>
            <span className={'text-xs text-gray-500 leading-3'}>Promoted</span>
          </div>
        </div>
      ) : null}

      <div
        className={classNames(
          'w-full aspect-square flex justify-center items-center border-t border-b',
          asset && width ? '' : 'blur-md'
        )}
        style={
          asset
            ? undefined
            : {
                backgroundSize: '100%',
                backgroundRepeat: 'no-repeat',
                backgroundImage: `url(${ad?.largeThumbnailUrl ?? ad?.thumbnailUrl})`
              }
        }
      >
        <AnimatePresence>
          {asset && width ? (
            <motion.div
              className={'flex-1 w-full rounded-lg h-full'}
              initial={{ opacity: 0 }}
              animate={{ opacity: isLoading ? 0.5 : 1 }}
              exit={{ opacity: 0 }}
            >
              <AdCreativeMedia width={width} asset={asset} onLoad={onLoad} />
            </motion.div>
          ) : (
            <div className={'w-full flex justify-center items-center border-t border-b'}>
              {isLoading || !width ? null : (
                <span className={'text-gray-500 text-xs'}>Asset not longer available</span>
              )}
            </div>
          )}
        </AnimatePresence>
      </div>

      {likes || comments || shares ? (
        <div className='p-3 flex justify-between w-full'>
          {likes ? (
            <div className='flex gap-1 items-center'>
              <LinkedInLikesIcon className='h-5' />
              <span className='text-sm text-gray-500'>{likes}</span>
            </div>
          ) : null}

          <span className='text-sm text-gray-500'>
            {comments} comments · {shares} reposts
          </span>
        </div>
      ) : null}
    </div>
  );
};
