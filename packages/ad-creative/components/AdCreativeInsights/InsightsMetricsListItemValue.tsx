'use client';

import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-aria-components';
import { FieldRenderFormat } from '#/packages/model-field';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { classNames, useCopyToClipboard } from '#/packages/ui';
import { AssetTypeBadge } from '#/src/components/AdBreakdown/AssetTypeBadge';

const InsightsMetricsListItemValueBasic: React.FC<{
  value: string;
  label: string | React.ReactNode;
  truncate?: boolean;
  handleCopy: () => void;
  preFinalLabel: any;
}> = ({ value, label, truncate, handleCopy, preFinalLabel }) => {
  const { copy } = useCopyToClipboard({
    text: value,
    onCopy: handleCopy,
    hoverTooltipText: null
  });

  // TODO: add a button to copy the value
  return (
    <span
      className={classNames(
        'text-sm font-normal leading-6 gap-x-1',
        truncate
          ? 'truncate'
          : typeof preFinalLabel === 'string' && preFinalLabel?.includes(' ')
            ? 'break-words'
            : 'break-all',
        typeof value === 'undefined' || value === null ? 'text-gray-700' : 'text-black'
      )}
      onClick={() => copy()}
    >
      {label}
    </span>
  );
};

export const InsightsMetricsListItemValue: React.FC<{
  value: any;
  icon?: React.ElementType;
  label: string;
  renderFormat?: FieldRenderFormat | 'assetType';
  currency?: string;
  truncate?: boolean;
  render?: (value: any) => any;
}> = (props) => {
  const { label, value, render, renderFormat, currency, truncate, icon: Icon } = props;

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

  const preFinalLabel =
    label ||
    (renderFormat === 'assetType' && (
      <AssetTypeBadge assetType={value} size={'md'} color={'neutral'} />
    )) ||
    formatValueFull(value, { format: renderFormat as FieldRenderFormat, currency });

  const finalLabel = preFinalLabel && (
    <div className={'flex items-center gap-x-1.5'}>
      {Icon && <Icon className={'w-4 h-4 text-secondary-800'} />}
      {preFinalLabel}
    </div>
  );

  if (!finalLabel) {
    return;
  }

  const renderURL = (value: string, label: string | React.ReactNode) => (
    <div
      className={classNames(
        'group relative flex items-start gap-x-1.5 leading-6',
        truncate
          ? 'truncate'
          : typeof preFinalLabel === 'string' && preFinalLabel?.includes(' ')
            ? 'break-words'
            : 'break-all'
      )}
    >
      <Link
        target={'_blank'}
        href={value}
        className={classNames(
          'text-sm font-medium text-gray-800 group-hover:text-primary-900 after:absolute after:inset-0 leading-5 mt-0.5 max-w-full',
          truncate
            ? 'truncate'
            : typeof preFinalLabel === 'string' && preFinalLabel?.includes(' ')
              ? 'break-words'
              : 'break-all'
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

  const renderBasic = (value: string, label: string | React.ReactNode) => (
    <InsightsMetricsListItemValueBasic
      value={value}
      label={label}
      truncate={truncate}
      handleCopy={handleCopy}
      preFinalLabel={preFinalLabel}
    />
  );

  const finalRender = renderFormat === FieldRenderFormat.URL ? renderURL : render || renderBasic;

  return finalRender(value, finalLabel);
};
