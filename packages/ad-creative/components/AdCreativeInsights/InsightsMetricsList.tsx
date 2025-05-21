'use client';
import React from 'react';
import { InsightsMetricsListItemValue } from '#/packages/ad-creative/components/AdCreativeInsights/InsightsMetricsListItemValue';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { Skeleton, classNames } from '#/packages/ui';

export const InsightsMetricsList: React.FC<{
  size: 'md' | 'lg';
  items: {
    key: string;
    label: string;
    value: any;
    name?: string;
    renderFormat?: FieldRenderFormat;
    render?: (value: any) => any;
  }[];
  adsAccounts: AdsAccount[];
  loading?: boolean;
}> = (props) => {
  const { items, adsAccounts, loading = false, layout, truncate, size = 'md' } = props;
  const { modelFieldsMap } = useModelFieldsByAdsAccounts(adsAccounts);
  const currency = adsAccounts[0]?.currency;

  return (
    <div className={'flex flex-col divide-gray-100 divide-y'}>
      {items.map((item, i) => {
        const field = modelFieldsMap?.get(item.key);

        return field || loading ? (
          <InsightsMetricsListItem
            className={size === 'md' ? 'py-1.5' : 'py-3'}
            truncate={truncate}
            key={item.key}
            label={item.label}
            sublabel={item.sublabel}
            name={(item.name || field?.name || field?.propertyName) as React.ReactNode}
            renderFormat={item.renderFormat || field?.renderFormat}
            render={item.render}
            value={item.value}
            labelIcon={item.labelIcon}
            currency={currency}
            loading={loading}
            layout={layout}
          />
        ) : null;
      })}
    </div>
  );
};

export const InsightsMetricsListItem: React.FC<{
  name?: any;
  value: any;
  renderFormat?: FieldRenderFormat;
  label?: string;
  currency?: string;
  loading?: boolean;
  layout?: 'equal';
  truncate?: boolean;
  className?: string;
  render?: (value: any) => any;
}> = (props) => {
  const {
    name,
    label,
    labelIcon,
    value,
    sublabel,
    renderFormat,
    render,
    currency,
    loading,
    layout,
    truncate,
    className
  } = props;

  return (
    <div className={classNames('flex items-start gap-x-4 justify-between', className)}>
      <div className={classNames('truncate', layout === 'equal' ? 'w-6/12' : 'w-4/12')}>
        <Skeleton active={Boolean(loading)}>
          <span className={'text-sm text-gray-600 whitespace-nowrap'}>{name}</span>
        </Skeleton>
      </div>
      <div
        className={classNames(
          'flex flex-col gap-y-0.5 items-start',
          layout === 'equal' ? 'w-6/12' : 'w-8/12',
          truncate ? 'truncate' : 'shrink-0'
        )}
      >
        <Skeleton active={Boolean(loading)} className={'h-5 mt-0.5'}>
          <InsightsMetricsListItemValue
            label={label}
            icon={labelIcon}
            value={value}
            renderFormat={renderFormat}
            currency={currency}
            truncate={truncate}
            render={render}
          />
        </Skeleton>
        {sublabel ? (
          <span className={'text-gray-500 text-[11px] tracking-wide'}>{sublabel}</span>
        ) : null}
      </div>
    </div>
  );
};
