import React from 'react';
import { Skeleton, classNames, truncateText } from '#/packages/ui';

export const GallerySnippetTextPreview = (props) => {
  const { size, item, xKey, width, showPlaceholder, openData } = props;

  return (
    <div
      className={classNames(
        'bg-gray-50 flex flex-col flex-0 shrink-0 aspect-square items-center justify-center  border border-gray-100 rounded-t',
        openData ? 'cursor-pointer' : '',
        size === 'xs' ? 'p-1' : 'p-4'
      )}
      style={{
        height: `${width}px`
      }}
      onClick={openData ? () => openData?.(item) : undefined}
    >
      {showPlaceholder ? (
        <>
          <Skeleton
            active={showPlaceholder}
            width={'50%'}
            height={['xs', 'sm'].includes(size) ? '12px' : undefined}
            className={['xs', 'sm'].includes(size) ? 'my-0.5' : ''}
          />

          <Skeleton
            active={showPlaceholder}
            width={'75%'}
            height={['xs', 'sm'].includes(size) ? '12px' : undefined}
            className={['xs', 'sm'].includes(size) ? 'my-0.5' : ''}
          />
        </>
      ) : (
        <p
          className={classNames('font-medium text-gray-900 text-center break-words max-w-full', {
            'text-[8px] leading-[10px] text-gray-800': size === 'xs',
            'text-xs': size === 'sm',
            'text-sm': size === 'md'
          })}
        >
          {showPlaceholder ? 'placeholder' : truncateText(item[xKey] || 'None', 144)}
        </p>
      )}
    </div>
  );
};
