import { CheckCircleIcon } from '@heroicons/react/20/solid';
import { ChevronRightIcon } from '@heroicons/react/24/outline';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useEffect, useMemo, useState } from 'react';
import {
  type AdCreative,
  type AdCreativeAsset,
  AdCreativeAssetType
} from '#/packages/ad-creative/types/AdCreative';
import { modelFieldsKeysMap } from '#/packages/model-field/constants/modelFieldsKeysMap';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { AvatarInitials, Button, Skeleton, classNames, formatURLLabel } from '#/packages/ui';
import { AdCreativeMedia } from '../AdCreativeMedia';

export const FacebookFeed: React.FC<{
  ad?: AdCreative;
  assets?: AdCreativeAsset[];
  width: number;
  isLoading?: boolean;
  onLoad: () => void;
}> = (props) => {
  const { ad, assets: adAssets, width, isLoading, onLoad } = props;
  const {
    title,
    body,
    landingPage,
    cta,
    callToActionType,
    ctaUrl = landingPage
  } = (ad || {}) as AdCreative;
  const [currentAssetIndex, setCurrentAssetIndex] = useState(0);

  const assets = useMemo(() => {
    if (ad?.assetType === AdCreativeAssetType.CAROUSEL) {
      return adAssets;
    }

    return [adAssets?.[0]];
  }, [ad?.assetType, adAssets]);

  useEffect(() => {
    setCurrentAssetIndex(0);
  }, [assets]);

  return (
    <div
      key={assets?.[currentAssetIndex]?.id}
      className={'w-full overflow-hidden rounded-lg shadow-xl bg-white'}
    >
      {ad?.[Breakdown.FACEBOOK_PAGE_NAME] ? (
        <div className={'flex gap-3 px-3 pt-4 pb-4'}>
          <AvatarInitials
            size={'lg'}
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
          'w-full aspect-video group flex justify-center items-center border-t border-b relative',
          assets?.[currentAssetIndex] && width ? '' : 'blur-md'
        )}
        style={
          assets?.[currentAssetIndex]
            ? undefined
            : {
                backgroundSize: '100%',
                backgroundRepeat: 'no-repeat',
                backgroundImage: `url(${ad?.largeThumbnailUrl || ad?.thumbnailUrl})`
              }
        }
      >
        {currentAssetIndex === 0 ? null : (
          <div
            className='absolute w-8 h-8 z-20 flex items-center justify-center left-2 bg-black/10 cursor-pointer rounded-full text-white top-0 bottom-0 m-auto group-hover:opacity-100 opacity-0 transition-all'
            onClick={() => setCurrentAssetIndex(currentAssetIndex - 1)}
          >
            <ChevronRightIcon className='w-5 h-5 -translate-x-px rotate-180' />
          </div>
        )}

        {assets?.[currentAssetIndex + 1] ? (
          <div
            className='absolute w-8 h-8 z-20 flex items-center justify-center right-2 bg-black/10 cursor-pointer rounded-full text-white top-0 bottom-0 m-auto group-hover:opacity-100 opacity-0 transition-all'
            onClick={() => setCurrentAssetIndex(currentAssetIndex + 1)}
          >
            <ChevronRightIcon className='w-5 h-5 translate-x-px' />
          </div>
        ) : null}

        <div className='absolute z-20 bottom-3 right-0 left-0 w-fit m-auto flex gap-1 group-hover:opacity-100 opacity-0 transition-all'>
          {assets?.length &&
            assets?.length > 1 &&
            assets?.map((_, index) => (
              <div
                className={classNames(
                  'w-2 h-2 rounded-full bg-white cursor-pointer',
                  index === currentAssetIndex ? 'opacity-100' : 'opacity-50'
                )}
                onClick={() => setCurrentAssetIndex(index)}
                key={index}
              />
            ))}
        </div>

        <AnimatePresence>
          {assets?.[currentAssetIndex] && width ? (
            <motion.div
              className={'flex-1 w-full rounded-lg'}
              initial={{ opacity: 0 }}
              animate={{ opacity: isLoading ? 0.5 : 1 }}
              exit={{ opacity: 0 }}
            >
              <AdCreativeMedia width={width} asset={assets?.[currentAssetIndex]} onLoad={onLoad} />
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
            {ad?.[Breakdown.LANDING_PAGE] ? (
              <span>{formatURLLabel(ad?.[Breakdown.LANDING_PAGE]).replace(/\/.*/, '')}</span>
            ) : null}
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
              {cta ||
                (callToActionType &&
                  modelFieldsKeysMap?.[Breakdown.CALL_TO_ACTION_TYPE]?.[callToActionType]) ||
                'Learn more'}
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
