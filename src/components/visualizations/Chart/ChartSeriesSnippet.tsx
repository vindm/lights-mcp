import React from 'react';
import { Skeleton, classNames } from '#/packages/ui';
import { formatItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import { Thumbnail } from '#/src/components/Thumbnail';
import { formatBreakdownLabel } from '#/src/components/visualizations/utils';

export const ChartSeriesSnippet = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'> & {
    label: string;
    countAdId?: number;
    thumbnailUrl?: string;
    color?: string;
    showPlaceholder?: boolean;
    includeThumbnail?: boolean;
    onPictureClick?(e: React.SyntheticEvent): void;
    onInfoClick?(e: React.SyntheticEvent): void;
  }
>((props, ref) => {
  const {
    label,
    color,
    thumbnailUrl,
    countAdId,
    showPlaceholder = false,
    includeThumbnail = Boolean(thumbnailUrl),
    className,
    onPictureClick,
    onInfoClick,
    breakdown,
    ...rest
  } = props;

  return (
    <div
      ref={ref}
      {...rest}
      className={classNames(
        className,
        'flex shrink-0 items-center gap-2 truncate',
        includeThumbnail ? '' : 'flex-wrap'
      )}
    >
      <ChartSeriesSnippetThumbnail
        color={color}
        thumbnailUrl={thumbnailUrl}
        includeThumbnail={includeThumbnail}
        showPlaceholder={showPlaceholder}
        onClick={onPictureClick}
      />
      <ChartSeriesSnippetInfo
        label={label}
        countAdId={countAdId}
        includeThumbnail={includeThumbnail}
        breakdown={breakdown}
        showPlaceholder={showPlaceholder}
        onClick={includeThumbnail ? onInfoClick : undefined}
      />
    </div>
  );
});
export const ChartSeriesSnippetThumbnail = (props) => {
  const { color, includeThumbnail, thumbnailUrl, showPlaceholder, className, onClick } = props;

  return (
    <div
      className={classNames(
        className,
        'inline-block relative rounded transition-all',
        `border-[2px] border-solid border-transparent`,
        color ? `border-${color}` : '',
        !(includeThumbnail || showPlaceholder) ? `w-full` : ''
      )}
    >
      {(includeThumbnail || showPlaceholder) && (
        <Thumbnail
          key={thumbnailUrl}
          width={32}
          height={32}
          loading={showPlaceholder}
          className={classNames('m-px w-8 h-8 rounded')}
          src={thumbnailUrl}
          onClick={onClick}
        />
      )}
    </div>
  );
};
export const ChartSeriesSnippetInfo = (props) => {
  const { label, countAdId, breakdown, showPlaceholder, className, ...rest } = props;

  return (
    <div
      className={classNames(
        className,
        'flex flex-1 flex-col truncate w-full cursor-pointer gap-y-0.5 justify-center'
      )}
      {...rest}
    >
      <Skeleton active={showPlaceholder} width={'100%'}>
        <span className='text-xs truncate font-sans font-medium w-full leading-[14px]'>
          {showPlaceholder
            ? 'Some long title'
            : breakdown
              ? formatBreakdownLabel(breakdown, label)
              : label}
        </span>
      </Skeleton>
      <Skeleton active={showPlaceholder} width={'33%'}>
        <span className='text-xs truncate font-sans font-medium text-gray-500 max-w-full leading-[14px]'>
          {showPlaceholder ? '10 ads' : formatItemsCountLabel(countAdId)}
        </span>
      </Skeleton>
    </div>
  );
};
