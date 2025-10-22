import { DocumentTextIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { AdCreativeAssetType } from '#/packages/ad-creative/types/AdCreative';
import { classNames } from '#/packages/ui';
import { AssetTypeOptions } from '../utils/assertTypeOptions';
import { assetTypeToHumanLanguage } from '../utils/assetTypeToHumanLanguage';

export const AssetTypeBadge: React.FC<{
  assetType: AdCreativeAssetType;
  color?: 'neutral' | 'secondary';
}> = (props) => {
  const { assetType, color = 'secondary' } = props;

  const assetTypeConfig = AssetTypeOptions[assetType] || {
    label: assetTypeToHumanLanguage(assetType),
    icon: DocumentTextIcon
  };

  if (!assetType) {
    return null;
  }

  return (
    <div
      className={classNames(
        'flex items-center rounded',
        'px-2 py-1 gap-x-1.5 [&>svg]:w-4 text-xs font-medium',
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
