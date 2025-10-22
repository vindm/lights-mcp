import React, { FC } from 'react';
import { Skeleton, classNames, truncateText } from '#/packages/ui';
import waves2Svg from '#/packages/ui/src/illustrations/waves2.svg';
import { ChartSize } from '../../common/types';
import { useGalleryContext } from '../hooks/useGalleryContext';
import { GallerySnippetTextPreviewContentProps, GallerySnippetTextPreviewProps } from '../types';

export const GallerySnippetTextPreview: FC<GallerySnippetTextPreviewProps> = (props) => {
  const { title, item, showPlaceholder, onClick } = props;
  const { size } = useGalleryContext();

  return (
    <div
      className={classNames(
        'relative bg-neutral-10 flex flex-col flex-0 shrink-0 aspect-square items-center justify-center border border-neutral-100 rounded-t',
        onClick ? 'cursor-pointer' : '',
        size === ChartSize.XS ? 'p-1' : 'p-4 border-0 border-b'
      )}
      onClick={onClick ? () => onClick?.(item) : undefined}
    >
      <div
        className={classNames(
          `absolute inset-0 max-sm:hidden bg-neutral-50`,
          showPlaceholder && 'animate-pulse'
        )}
        style={
          size !== ChartSize.XS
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

      <GallerySnippetTextPreviewContent showPlaceholder={showPlaceholder} title={title} />
    </div>
  );
};

const GallerySnippetTextPreviewContent: FC<GallerySnippetTextPreviewContentProps> = ({
  showPlaceholder,
  title
}) => {
  const { size } = useGalleryContext();

  if (showPlaceholder) {
    return (
      <div className={'flex flex-col flex-1 gap-1 w-full items-center justify-center'}>
        <Skeleton
          active={showPlaceholder}
          width={'80%'}
          height={'8px'}
          className={
            [ChartSize.XS, ChartSize.SM, ChartSize.BASE_COMPACT].includes(size) ? 'my-0.5' : ''
          }
        />
      </div>
    );
  }

  if (size === ChartSize.XS) {
    return <GallerySnippetTextPreviewXS />;
  }

  return (
    <p
      className={classNames(
        'font-medium text-gray-900 text-center break-words max-w-full relative z-10',
        {
          'text-xs': size === ChartSize.SM || size === ChartSize.BASE_COMPACT,
          'text-sm': size === ChartSize.BASE
        }
      )}
    >
      {showPlaceholder ? 'placeholder' : truncateText(title || 'None', 144)}
    </p>
  );
};

const GallerySnippetTextPreviewXS = () => (
  <div className='relative z-10 w-full h-full p-0.5 items-start justify-center flex flex-col gap-1'>
    <div className='bg-neutral-600 w-full h-[3px] rounded-full' />
    <div className='bg-neutral-600 w-full h-[3px] rounded-full' />
    <div className='bg-neutral-600 w-full h-[3px] rounded-full' />
    <div className='bg-neutral-600 w-1/2 h-[3px] rounded-full' />
  </div>
);
