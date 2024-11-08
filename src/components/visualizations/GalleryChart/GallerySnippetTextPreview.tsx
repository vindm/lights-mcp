import React from 'react';
import { normalizeBreakdownTitle } from '#/packages/model-field/utils/normalizeBreakdownTitle';
import { Skeleton, classNames, truncateText } from '#/packages/ui';

export const GallerySnippetTextPreview = (props) => {
  const { size, adsAccounts, item, xKey, width, showPlaceholder, openData } = props;

  return (
    <div
      className={classNames(
        'bg-primary-50 flex flex-col flex-0 shrink-0 aspect-square items-center justify-center  border border-primary-100 rounded-t',
        openData ? 'cursor-pointer' : '',
        size === 'xs' ? 'p-1' : 'p-4'
      )}
      style={{
        height: `${width}px`
      }}
      onClick={openData ? () => openData?.(item) : undefined}
    >
      {showPlaceholder ? (
        <div className={'flex flex-col flex-1 gap-1 w-full items-center justify-center'}>
          <Skeleton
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
          />
        </div>
      ) : (
        <p
          className={classNames('font-medium text-gray-900 text-center break-words max-w-full', {
            'text-[8px] leading-[10px] text-gray-800': size === 'xs',
            'text-xs': size === 'sm',
            'text-sm': size === 'md'
          })}
        >
          {showPlaceholder
            ? 'placeholder'
            : truncateText(
                normalizeBreakdownTitle({
                  data: item,
                  adsAccounts,
                  propertyName: xKey
                }) || 'None',
                144
              )}
        </p>
      )}
    </div>
  );
};
