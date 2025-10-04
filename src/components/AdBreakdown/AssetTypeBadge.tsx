import { DocumentTextIcon } from '@heroicons/react/24/solid';
import React from 'react';
import { AdCreativeAssetType } from '#/packages/ad-creative/types/AdCreative';
import { classNames } from '#/packages/ui';
import { AssetTypeOptions } from '#/src/components/AdBreakdown/AssetTypeOptions';

function toHumanLanguage(value: string) {
  if (!value) return '';
  return value
    .split(/[_\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ');
}

export const AssetTypeBadge: React.FC<{
  assetType: AdCreativeAssetType;
  size?: 'sm' | 'md' | 'lg';
  color?: 'neutral' | 'secondary';
}> = (props) => {
  const { assetType, size = 'lg', color = 'secondary' } = props;

  const assetTypeConfig = AssetTypeOptions[assetType] || {
    label: toHumanLanguage(assetType),
    icon: DocumentTextIcon
  };

  if (!assetType) {
    return null;
  }

  return (
    <div
      className={classNames(
        'flex items-center rounded',
        {
          'px-2 py-2 gap-x-2 [&>svg]:w-6 [&>svg]:w-6 text-sm': size === 'lg',
          'px-2 py-1 gap-x-1.5 [&>svg]:w-4 [&>svg]:w-4 text-xs font-medium': size === 'md'
        },
        {
          'bg-gray-100 text-gray-900': color === 'neutral',
          'bg-black/50 text-white': color === 'secondary'
        }
      )}
    >
      <assetTypeConfig.icon />
      <span>{assetTypeConfig.label}</span>
    </div>
  );
};
