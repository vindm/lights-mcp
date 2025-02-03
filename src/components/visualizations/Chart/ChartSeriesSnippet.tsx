import React, { useContext } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { normalizeBreakdownTitle } from '#/packages/model-field/utils/normalizeBreakdownTitle';
import { MenuItems, Skeleton, classNames } from '#/packages/ui';
import { formatItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import { ReportItemDropdown } from '#/src/components/Report/ReportItemDropdown';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartThumbnail } from '#/src/components/visualizations/Chart/ChartThumbnail';
import { formatBreakdownLabel } from '#/src/components/visualizations/utils';
import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';

export const ChartSeriesSnippet = React.memo(
  React.forwardRef<
    HTMLDivElement,
    React.ComponentProps<'div'> & {
      label: string;
      countAdId?: number;
      thumbnailUrl?: string;
      color?: string;
      truncate?: boolean;
      breakdownField?: ModelField | null;
      showPlaceholder?: boolean;
      includeThumbnail?: boolean;
      colorOpacity?: number;
      onPictureClick?(e: React.SyntheticEvent): void;
      onInfoClick?(e: React.SyntheticEvent): void;
      actions?: MenuItems;
      isActionsOpen?: boolean;
      setIsActionsOpen?: (isOpen: boolean) => void;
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
      focused,
      actions,
      isActionsOpen,
      setIsActionsOpen,
      ...rest
    } = props;

    const { id, adsAccountIds } = useContext(ChartContext);
    const adsAccounts = useModelAdsAccounts(id, adsAccountIds);

    if (!label) {
      return null;
    }

    return (
      <div
        ref={ref}
        {...rest}
        className={classNames(
          'group flex transition-all duration-250',
          showPlaceholder || includeThumbnail ? 'items-center gap-2' : 'gap-2 py-1.5 items-stretch',
          className
        )}
      >
        <ChartSeriesSnippetThumbnail
          data-picture-group-id={props['data-group-id']}
          alt={`${label} thumbnail`}
          breakdownField={breakdownField}
          focused={focused}
          src={thumbnailUrl}
          color={color}
          colorOpacity={colorOpacity}
          includeThumbnail={includeThumbnail}
          showPlaceholder={showPlaceholder}
          onClick={onPictureClick}
        />
        <ChartSeriesSnippetInfo
          data-info-group-id={props['data-group-id']}
          label={label}
          truncate={truncate}
          countAdId={countAdId}
          adsAccounts={adsAccounts}
          breakdownField={breakdownField}
          showPlaceholder={showPlaceholder}
          onClick={includeThumbnail ? onInfoClick : undefined}
        />
        {actions?.length ? (
          <ReportItemDropdown
            hidden
            items={actions}
            open={isActionsOpen}
            onOpenChange={setIsActionsOpen}
            buttonClassName={classNames(
              'my-0 group-hover:-mx-0.5 group-hover:my-0',
              focused ? 'opacity-50 w-6 mx-0.5 px-1' : ''
            )}
          />
        ) : null}
      </div>
    );
  })
);

export const ChartSeriesSnippetThumbnail = React.memo((props) => {
  const {
    breakdownField,
    color,
    colorOpacity,
    includeThumbnail,
    showPlaceholder,
    className,
    focused,
    ...rest
  } = props;

  return (
    <div
      className={classNames(
        className,
        'flex relative rounded transition-all delay-50 duration-250',
        `border-solid border-transparent`,
        focused ? 'outline outline-1 outline-black' : '',
        color ? `border-${color}/${colorOpacity * 100}` : '',
        !(showPlaceholder || includeThumbnail) ? `border-[2px] h-auto` : 'border-[2px] inline-block'
      )}
    >
      {(showPlaceholder || includeThumbnail) && (
        <ChartThumbnail
          breakdown={breakdownField?.propertyName}
          key={rest.src}
          width={36}
          height={36}
          loading={Boolean(showPlaceholder)}
          className={classNames(
            rest.onClick ? 'cursor-zoom-in' : '',
            'm-px w-9 h-9 rounded hover:opacity-80 transition'
          )}
          {...rest}
        />
      )}
    </div>
  );
});

export const ChartSeriesSnippetInfo = React.memo(
  (
    props: React.ComponentProps<'div'> & {
      label: string;
      truncate?: boolean;
      countAdId?: number;
      adsAccounts?: AdsAccount[];
      breakdownField?: ModelField;
      showPlaceholder?: boolean;
    }
  ) => {
    const {
      label,
      truncate,
      countAdId,
      breakdownField,
      adsAccounts,
      showPlaceholder,
      className,
      ...rest
    } = props;

    return (
      <div
        className={classNames(
          className,
          'flex flex-1 w-full gap-y-0.5 max-w-full',
          'break-words overflow-hidden',
          truncate ? 'truncate' : '',
          props.onClick ? 'cursor-pointer' : ''
        )}
        {...rest}
      >
        <div className={truncate ? 'truncate flex flex-1 flex-col gap-0.5' : 'grid gap-0.5'}>
          <Skeleton active={showPlaceholder} wFull className={'max-w-72'} size={'3xs'}>
            <span
              className={classNames(
                'text-xs text-gray-700 font-sans font-medium w-full leading-[14px] min-w-full ',
                truncate ? 'truncate' : 'text-wrap inline-block'
              )}
            >
              {showPlaceholder
                ? 'Some long title'
                : normalizeBreakdownTitle({
                    adsAccounts,
                    propertyName: breakdownField?.propertyName,
                    data: {
                      [breakdownField?.propertyName]: label
                    },
                    title: breakdownField
                      ? formatBreakdownLabel(breakdownField.propertyName, label)
                      : label
                  })}
            </span>
          </Skeleton>
          <div className={'flex flex-wrap gap-1'}>
            <Skeleton active={showPlaceholder} width={'33%'} size={'3xs'}>
              <span className='truncate text-xs text-gray-500 font-sans max-w-full leading-[14px]'>
                {showPlaceholder ? '10 ads' : countAdId ? formatItemsCountLabel(countAdId) : ''}
              </span>
            </Skeleton>
          </div>
        </div>
      </div>
    );
  }
);
