import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-aria-components';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { FieldRenderFormat, ModelField } from '#/packages/model-field/types/ModelField';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { Button, Skeleton, classNames } from '#/packages/ui';

export const InsightsMetricsList: React.FC<{
  items: {
    key: string;
    label: string;
    value: any;
    name?: string;
    renderFormat?: FieldRenderFormat;
    render?: (value: any) => any;
  }[];
  currency?: string;
  modelFieldsMap?: ModelFieldsMap;
  loading?: boolean;
}> = (props) => {
  const { items, modelFieldsMap, loading, currency, layout, truncate } = props;

  return (
    <div className={'flex flex-col divide-gray-100 divide-y'}>
      {items.map((item, i) => {
        const field = modelFieldsMap?.get(item.key);

        return field || loading ? (
          <InsightsMetricsListItem
            className={'py-1.5'}
            truncate={truncate}
            key={item.key}
            label={item.label}
            sublabel={item.sublabel}
            name={(item.name || field?.name || field?.propertyName) as React.ReactNode}
            renderFormat={item.renderFormat || field?.renderFormat}
            render={item.render}
            value={item.value}
            currency={currency}
            loading={loading}
            layout={layout}
          />
        ) : null;
      })}
    </div>
  );
};

export const breakdownLabels: Record<string, string> = {
  [Breakdown.AD_ID]: 'Ad ID'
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
        <Skeleton active={Boolean(loading)}>
          <ItemValue
            label={label}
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

const ItemValue: React.FC<{
  value: any;
  label: string;
  renderFormat?: FieldRenderFormat;
  currency?: string;
  truncate?: boolean;
  render?: (value: any) => any;
}> = (props) => {
  const { label, value, render, renderFormat, currency, truncate } = props;

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (copied) {
      // set it back to default state after a while
      const timeout = setTimeout(() => {
        setCopied(false);
      }, 3000);

      return () => {
        clearTimeout(timeout);
      };
    }
  }, [copied]);

  const handleCopy = useCallback(() => {
    setCopied(true);
  }, []);

  const finalLabel = label || formatValueFull(value, renderFormat as FieldRenderFormat, currency);

  if (!finalLabel) {
    return;
  }

  const renderURL = (value, label) => (
    <div
      className={classNames(
        'group relative flex items-start gap-x-1.5 leading-6',
        truncate ? 'truncate' : finalLabel?.includes(' ') ? 'break-words' : 'break-all'
      )}
    >
      <Link
        target={'_blank'}
        href={value}
        className={classNames(
          'text-sm font-medium text-gray-800 group-hover:text-primary-900 after:absolute after:inset-0 leading-5 mt-0.5',
          truncate ? 'truncate' : ''
        )}
      >
        {label}
      </Link>
      <ArrowTopRightOnSquareIcon
        className={
          'shrink-0 text-gray-500 w-3 h-3 my-1.5 opacity-0 group-hover:opacity-100 transition-opacity'
        }
      />
    </div>
  );

  const renderBasic = (value, label) => (
    <CopyToClipboard text={value} onCopy={handleCopy}>
      <span
        className={classNames(
          'text-sm leading-6',
          truncate ? 'truncate' : label?.includes(' ') ? 'break-words' : 'break-all',
          typeof value === 'undefined' || value === null ? 'text-gray-700' : 'text-black'
        )}
      >
        {label}
      </span>
    </CopyToClipboard>
  );

  const finalRender = renderFormat === FieldRenderFormat.URL ? renderURL : render || renderBasic;

  return finalRender(value, finalLabel);
};
