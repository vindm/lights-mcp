import React, { useContext } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { normalizeBreakdownTitle } from '#/packages/model-field/utils/normalizeBreakdownTitle';
import { Skeleton, classNames } from '#/packages/ui';
import { getAdBreakdownItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import { MetricsList } from '#/src/components/metrics/MetricsList';
import { MetricsListItemProps } from '#/src/components/metrics/types';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { MetricsListItem } from '../../metrics/MetricsListItem';

export const GallerySnippetInfo = (props) => {
  const {
    size,
    item,
    adsAccounts,
    openData,
    showPlaceholder,
    xKeys,
    selectedColumns,
    colorScale,
    focused
  } = props;

  const { currency, adsAccountIds, focusedExternally } = useContext(ChartContext);
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  return (
    <div
      className={classNames(
        'flex flex-col p-4 pb-0 gap-y-2 text-sm shrink-0 transition-all',
        openData ? 'cursor-pointer' : '',
        focused ? (focusedExternally ? 'bg-gray-50' : 'bg-gray-100') : 'bg-white hover:bg-gray-100',
        size === 'md' ? 'pb-4' : ''
      )}
      onClick={openData ? () => openData?.(item) : undefined}
    >
      <div className={'flex items-center justify-between truncate gap-x-1'}>
        <Skeleton
          active={showPlaceholder}
          width={'75%'}
          height={['xs', 'sm'].includes(size) ? '12px' : undefined}
          className={['xs', 'sm'].includes(size) ? 'my-0.5' : ''}
        >
          <h3
            className={classNames('truncate', {
              'font-medium text-gray-700 text-xs': size === 'xs' || size === 'sm',
              'font-medium text-gray-900 text-sm': size === 'md'
            })}
          >
            {normalizeBreakdownTitle({
              data: item,
              adsAccounts,
              keys: xKeys
            })}
          </h3>
        </Skeleton>
        <Skeleton
          active={showPlaceholder}
          height={['xs', 'sm'].includes(size) ? '12px' : undefined}
          className={['xs', 'sm'].includes(size) ? 'my-0.5' : ''}
        >
          <span className='text-xs text-center font-sans  text-gray-500 max-w-full'>
            {showPlaceholder ? (
              '10 ads'
            ) : item.countAdId > 1 ? (
              <span className={'ml-2'}>{getAdBreakdownItemsCountLabel(item)}</span>
            ) : (
              ''
            )}
          </span>
        </Skeleton>
      </div>
      <MetricsList
        size={size === 'xs' || size === 'sm' ? 'xs' : 'sm'}
        loading={showPlaceholder}
        items={selectedColumns.map((key: string) => {
          const prevValue = item?.previousPeriod?.[key];
          const positive = !key.startsWith('cost')
            ? item?.[key] > prevValue
            : item?.[key] < prevValue;
          const countAdId = item?.countAdId;

          return {
            key,
            value: item[key],
            compareValue: prevValue,
            positive: positive,
            countAdId
          };
        })}
        currency={currency}
        modelFieldsMap={modelFieldsMap}
        colorScale={colorScale}
        ListItem={ListItem}
      />
    </div>
  );
};
const ListItem = (props: MetricsListItemProps) => (
  <MetricsListItem
    {...props}
    disableMetricLabelIcon={true}
    className={classNames(props.className, '[&>div>div]:text-gray-600 [&>div]:gap-1')}
  />
);
