import { CheckCircleIcon } from '@heroicons/react/20/solid';
import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { AvatarInitials, Button, Image, Skeleton, classNames, formatURLLabel } from '#/packages/ui';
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

  return (
    <div key={asset?.id} className={'w-full overflow-hidden rounded-lg shadow-xl bg-white'}>
      {ad?.[Breakdown.FACEBOOK_PAGE_NAME] ? (
        <div className={'flex gap-3 px-3 pt-4'}>
          <AvatarInitials
            size={'xl'}
            className={'text-secondary-950 border'}
            name={ad?.[Breakdown.FACEBOOK_PAGE_NAME]}
            picture={`https://graph.facebook.com/${ad?.[Breakdown.FACEBOOK_PAGE_ID]}/picture`}
          />
          <div className={'flex flex-col justify-center gap-1'}>
            <div className={'flex gap-1 items-center leading-4'}>
              <span className={'text-sm font-medium leading-4'}>
                {ad?.[Breakdown.FACEBOOK_PAGE_NAME]}
              </span>{' '}
              <CheckCircleIcon className={'w-4 h-4 text-blue-500'} />
            </div>
            <span className={'text-xs text-gray-500 leading-3'}>Sponsored</span>
          </div>
        </div>
      ) : null}
      {body ? (
        <div className={'p-3 text-xs text-black'}>
          <p>{body}</p>
        </div>
      ) : isLoading ? (
        <div className={'flex flex-col px-3 py-4 gap-y-2'}>
          <Skeleton size={'3xs'} wFull />
          <Skeleton size={'3xs'} width={'75%'} />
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
                backgroundImage: `url(${ad?.largeThumbnailUrl || ad?.thumbnailUrl})`
              }
        }
      >
        <AnimatePresence>
          {asset && width ? (
            <motion.div
              className={'flex-1 w-full rounded-lg'}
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

      {title || ctaUrl ? (
        <div className={'p-3 text-xs flex gap-12 justify-between items-center w-full bg-[#f7f8fa]'}>
          <div className={'space-y-1'}>
            <span>{formatURLLabel(ad[Breakdown.LANDING_PAGE]).replace(/\/.*/, '')}</span>
            <div
              className={'text-[#1c2028] font-bold text-[15px] leading-5 '}
              style={{
                display: '-webkit-box',
                WebkitBoxOrient: 'vertical',
                WebkitLineClamp: 2,
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}
            >
              <span>{title}</span>
            </div>
          </div>
          {ctaUrl ? (
            <Button
              size={'md'}
              weight={'solid'}
              href={ctaUrl}
              target={'_blank'}
              noBorder
              className={'bg-[#e2e5e9] border-0 font-semibold text-[#1c2028]'}
            >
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
