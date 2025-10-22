import React, { FC } from 'react';
import { Skeleton, classNames } from '#/packages/ui';
import { getAdBreakdownItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import { MetricsList } from '../../common/components/MetricsList/MetricsList';
import { ChartSize } from '../../common/types';
import { useGalleryContext } from '../hooks/useGalleryContext';
import { GallerySnippetInfoProps } from '../types';

export const GallerySnippetInfo: FC<GallerySnippetInfoProps> = ({ item, onClick }) => {
  const { showPlaceholder, columns, currency, size } = useGalleryContext();

  return (
    <div
      className={classNames(
        'flex flex-col p-4 gap-y-2 text-sm shrink-0 transition-all',
        size === ChartSize.SM && 'p-2 pt-4 pb-2',
        size === ChartSize.BASE_COMPACT && 'p-2',
        onClick ? 'cursor-pointer' : ''
        // focused ? (focusedExternally ? 'bg-gray-50' : 'bg-gray-100') : 'bg-white hover:bg-gray-100',
      )}
      onClick={onClick ? () => onClick?.(item) : undefined}
    >
      <div
        className={classNames(
          'flex items-center justify-between truncate gap-x-1',
          size === ChartSize.BASE_COMPACT && 'flex-col items-start'
        )}
      >
        <Skeleton
          active={showPlaceholder}
          width={'75%'}
          height={
            [ChartSize.XS, ChartSize.SM, ChartSize.BASE_COMPACT].includes(size) ? '12px' : undefined
          }
          className={
            [ChartSize.XS, ChartSize.SM, ChartSize.BASE_COMPACT].includes(size) ? 'my-0.5' : ''
          }
        >
          <h3
            className={classNames('truncate', {
              'font-medium text-gray-700 text-xs':
                size === ChartSize.XS || size === ChartSize.SM || size === ChartSize.BASE_COMPACT,
              'font-medium text-gray-900 text-sm': size === ChartSize.BASE
            })}
          >
            {item.title}
          </h3>
        </Skeleton>

        <Skeleton
          active={showPlaceholder}
          height={
            [ChartSize.XS, ChartSize.SM, ChartSize.BASE_COMPACT].includes(size) ? '12px' : undefined
          }
          className={
            [ChartSize.XS, ChartSize.SM, ChartSize.BASE_COMPACT].includes(size) ? 'my-0.5' : ''
          }
        >
          <span className='text-xs text-center font-sans  text-gray-500 max-w-full'>
            {showPlaceholder ? (
              '10 ads'
            ) : item.countAdId > 1 ? (
              <span className={classNames('ml-2', size === ChartSize.BASE_COMPACT && 'ml-0')}>
                {getAdBreakdownItemsCountLabel(item)}
              </span>
            ) : (
              ''
            )}
          </span>
        </Skeleton>
      </div>
      <MetricsList
        size={
          size === ChartSize.XS || size === ChartSize.SM
            ? ChartSize.XS
            : size === ChartSize.BASE_COMPACT
              ? 'xxs'
              : ChartSize.SM
        }
        loading={showPlaceholder}
        values={item?.metricValues}
        compareValues={item?.compareValues}
        columns={columns}
        currency={currency}
        countAdId={item?.countAdId}
      />
    </div>
  );
};
