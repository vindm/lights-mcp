import React from 'react';
import {
  PhotoIcon,
  QueueListIcon,
  Square3Stack3DIcon,
  VideoCameraIcon,
  ViewColumnsIcon
} from '@heroicons/react/24/outline';
import { AdCreativeAssetType } from '#/src/types/AdCreative';

export const AssetTypeOptions: Record<AdCreativeAssetType, { label: string; icon: React.FC<any> }> =
  {
    [AdCreativeAssetType.IMAGE]: { label: 'Image', icon: PhotoIcon },
    [AdCreativeAssetType.VIDEO]: { label: 'Video', icon: VideoCameraIcon },
    [AdCreativeAssetType.CAROUSEL]: { label: 'Carousel', icon: ViewColumnsIcon },
    [AdCreativeAssetType.MIXED]: { label: 'Mixed', icon: Square3Stack3DIcon },
    [AdCreativeAssetType.UNKNOWN]: { label: 'Unknown', icon: QueueListIcon }
  };
