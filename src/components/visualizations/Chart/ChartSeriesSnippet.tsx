import React from 'react';
import { Skeleton, classNames } from '#/packages/ui';
import { formatItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import { Thumbnail } from '#/src/components/Thumbnail';
import { formatBreakdownLabel } from '#/src/components/visualizations/utils';
import { ModelField } from '#/src/types/ModelField';

export const ChartSeriesSnippet = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'> & {
    label: string;
    countAdId?: number;
    thumbnailUrl?: string;
    color?: string;
    truncate?: boolean;
    breakdownField?: ModelField;
    showPlaceholder?: boolean;
    includeThumbnail?: boolean;
    colorOpacity?: number;
    onPictureClick?(e: React.SyntheticEvent): void;
    onInfoClick?(e: React.SyntheticEvent): void;
  }
>((props, ref) => {
  const {
    label,
    color,
    thumbnailUrl,
    countAdId,
    truncate,
    showPlaceholder = false,
    includeThumbnail = Boolean(thumbnailUrl),
    className,
    onPictureClick,
    onInfoClick,
    breakdownField,
    colorOpacity = 1,
    ...rest
  } = props;

  return (
    <div
      ref={ref}
      {...rest}
      className={classNames(
        className,
        'flex items-center transition-all duration-250',
        showPlaceholder || includeThumbnail ? 'gap-2' : 'gap-1'
        // includeThumbnail ? '' : 'flex-wrap'
      )}
    >
      <ChartSeriesSnippetThumbnail
        color={color}
        colorOpacity={colorOpacity}
        thumbnailUrl={thumbnailUrl}
        includeThumbnail={includeThumbnail}
        showPlaceholder={showPlaceholder}
        onClick={onPictureClick}
      />
      <ChartSeriesSnippetInfo
        label={label}
        truncate={truncate}
        countAdId={countAdId}
        breakdownField={breakdownField}
        showPlaceholder={showPlaceholder}
        onClick={includeThumbnail ? onInfoClick : undefined}
      />
    </div>
  );
});
export const ChartSeriesSnippetThumbnail = React.memo((props) => {
  const {
    color,
    colorOpacity,
    includeThumbnail,
    thumbnailUrl,
    showPlaceholder,
    className,
    onClick
  } = props;

  return (
    <div
      className={classNames(
        className,
        'inline-block relative rounded transition-all delay-50 duration-250',
        `border-[2px] border-solid border-transparent`,
        color ? `border-${color}/${colorOpacity * 100}` : '',
        !(showPlaceholder || includeThumbnail) ? `w-full` : ''
      )}
    >
      {(showPlaceholder || includeThumbnail) && (
        <Thumbnail
          key={thumbnailUrl}
          width={36}
          height={36}
          loading={showPlaceholder}
          className={classNames('m-px w-9 h-9 rounded ')}
          src={thumbnailUrl}
          onClick={onClick}
        />
      )}
    </div>
  );
});

export const ChartSeriesSnippetInfo = (
  props: React.ComponentProps<'div'> & {
    label: string;
    truncate?: boolean;
    countAdId?: number;
    breakdownField?: ModelField;
    showPlaceholder?: boolean;
  }
) => {
  const { label, truncate, countAdId, breakdownField, showPlaceholder, className, ...rest } = props;

  return (
    <div
      className={classNames(
        className,
        'flex flex-1 w-full cursor-pointer gap-y-0.5 max-w-full',
        'break-words overflow-hidden',
        truncate ? 'truncate' : ''
      )}
      {...rest}
    >
      <div className={truncate ? 'truncate flex flex-col gap-0.5' : 'grid gap-0.5'}>
        <Skeleton active={showPlaceholder} width={'100%'}>
          <span
            className={classNames(
              'text-xs font-sans font-medium w-full leading-[14px] min-w-full ',
              truncate ? 'truncate' : 'text-wrap inline-block'
            )}
          >
            {showPlaceholder
              ? 'Some long title'
              : breakdownField
                ? formatBreakdownLabel(breakdownField.propertyName, label)
                : label}
          </span>
        </Skeleton>
        <div className={'flex flex-wrap text-gray-500 text-xs font-medium gap-1'}>
          {/*{showPlaceholder || breakdownField ? (*/}
          {/*  <Skeleton active={showPlaceholder} width={'33%'}>*/}
          {/*    <span className='truncate font-sans max-w-full leading-[14px]'>*/}
          {/*      {showPlaceholder ? 'Placeholder group' : `${breakdownField?.name} group`}*/}
          {/*    </span>*/}
          {/*    <span className={''}>{' | '}</span>*/}
          {/*  </Skeleton>*/}
          {/*) : null}*/}
          <Skeleton active={showPlaceholder} width={'33%'}>
            <span className='truncate font-sans max-w-full leading-[14px]'>
              {showPlaceholder ? '10 ads' : formatItemsCountLabel(countAdId)}
            </span>
          </Skeleton>
        </div>
      </div>
    </div>
  );
};
