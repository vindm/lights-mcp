import { QueueListIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { AdCreativeAssetType } from '#/packages/ad-creative/types/AdCreative';
import { classNames } from '#/packages/ui';
import { AssetTypeOptions } from '#/src/components/AdBreakdown/AssetTypeOptions';

export const AssetTypeBadge: React.FC<{
  assetType: AdCreativeAssetType;
  size?: 'sm' | 'md' | 'lg';
  color?: 'neutral' | 'secondary';
}> = (props) => {
  const { assetType, size = 'lg', color = 'secondary' } = props;

  const assetTypeConfig = AssetTypeOptions[assetType] || {
    label: 'Image',
    icon: QueueListIcon
  };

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
