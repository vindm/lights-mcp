import React from 'react';
import { normalizeBreakdownTitle } from '#/packages/model-field/utils/normalizeBreakdownTitle';
import { Skeleton, classNames, truncateText } from '#/packages/ui';
import waves2Svg from '#/packages/ui/src/illustrations/waves2.svg';

export const GallerySnippetTextPreview = (props) => {
  const { size, adsAccounts, item, xKeys, showPlaceholder, openData } = props;

  return (
    <div
      className={classNames(
        'relative bg-neutral-10 flex flex-col flex-0 shrink-0 aspect-square items-center justify-center border border-neutral-100 rounded-t',
        openData ? 'cursor-pointer' : '',
        size === 'xs' ? 'p-1' : 'p-4 border-0 border-b'
      )}
      onClick={openData ? () => openData?.(item) : undefined}
    >
      <div
        className={classNames(
          `absolute inset-0 max-sm:hidden bg-neutral-50`,
          showPlaceholder && 'animate-pulse'
        )}
        style={
          size !== 'xs'
            ? {
                WebkitMaskImage: `url(${waves2Svg.src})`,
                maskImage: `url(${waves2Svg.src})`,
                WebkitMaskSize: 'cover',
                maskSize: 'cover',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
                WebkitMaskRepeat: 'repeat-y',
                maskRepeat: 'repeat-y'
              }
            : {}
        }
      />
      {showPlaceholder ? (
        <div className={'flex flex-col flex-1 gap-1 w-full items-center justify-center'}>
          <Skeleton
            active={showPlaceholder}
            width={'80%'}
            height={'8px'}
            className={['xs', 'sm'].includes(size) ? 'my-0.5' : ''}
          />
          {/* <Skeleton
            active={showPlaceholder}
            width={'50%'}
            height={'12px'}
            className={['xs', 'sm'].includes(size) ? 'my-0.5' : ''}
          />

          <Skeleton
            active={showPlaceholder}
            width={'75%'}
            height={'12px'}
            className={['xs', 'sm'].includes(size) ? 'my-0.5' : ''}
          /> */}
        </div>
      ) : size === 'xs' ? (
        <div className='relative z-10 w-full h-full p-0.5 items-start justify-center flex flex-col gap-1'>
          <div className='bg-neutral-600 w-full h-[3px] rounded-full' />
          <div className='bg-neutral-600 w-full h-[3px] rounded-full' />
          <div className='bg-neutral-600 w-full h-[3px] rounded-full' />
          <div className='bg-neutral-600 w-1/2 h-[3px] rounded-full' />
        </div>
      ) : (
        <p
          className={classNames(
            'font-medium text-gray-900 text-center break-words max-w-full relative z-10',
            {
              'text-[8px] leading-[10px] text-gray-800': size === 'xs',
              'text-xs': size === 'sm',
              'text-sm': size === 'md'
            }
          )}
        >
          {showPlaceholder
            ? 'placeholder'
            : truncateText(
                normalizeBreakdownTitle({
                  data: item,
                  adsAccounts,
                  keys: xKeys
                }) || 'None',
                144
              )}
        </p>
      )}
    </div>
  );
};
