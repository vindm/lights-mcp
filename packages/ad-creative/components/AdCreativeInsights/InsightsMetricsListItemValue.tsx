'use client';
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-aria-components';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { FieldRenderFormat } from '#/packages/model-field';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { classNames } from '#/packages/ui';
import { AssetTypeBadge } from '#/src/components/AdBreakdown/AssetTypeBadge';

export const InsightsMetricsListItemValue: React.FC<{
  value: any;
  icon;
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
    formatValueFull(value, renderFormat as FieldRenderFormat, currency);

  const finalLabel = preFinalLabel && (
    <div className={'flex items-center gap-x-1.5'}>
      {Icon && <Icon className={'w-4 h-4 text-secondary-800'} />}
      {preFinalLabel}
    </div>
  );

  if (!finalLabel) {
    return;
  }

  const renderURL = (value, label) => (
    <div
      className={classNames(
        'group relative flex items-start gap-x-1.5 leading-6',
        truncate ? 'truncate' : preFinalLabel?.includes(' ') ? 'break-words' : 'break-all'
      )}
    >
      <Link
        target={'_blank'}
        href={value}
        className={classNames(
          'text-sm font-medium text-gray-800 group-hover:text-primary-900 after:absolute after:inset-0 leading-5 mt-0.5 max-w-full',
          truncate ? 'truncate' : preFinalLabel?.includes(' ') ? 'break-words' : 'break-all'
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
          truncate
            ? 'truncate'
            : typeof preFinalLabel === 'string' && preFinalLabel?.includes(' ')
              ? 'break-words'
              : 'break-all',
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
