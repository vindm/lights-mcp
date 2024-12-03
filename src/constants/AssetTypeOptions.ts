import {
  ChartBarIcon,
  ChatBubbleBottomCenterIcon,
  NewspaperIcon,
  PhotoIcon,
  QueueListIcon,
  Square3Stack3DIcon,
  VideoCameraIcon,
  ViewColumnsIcon
} from '@heroicons/react/24/outline';
import React from 'react';
import { AdCreativeAssetType } from '#/src/types/AdCreative';

export const AssetTypeOptions: Record<AdCreativeAssetType, { label: string; icon: React.FC<any> }> =
  {
    [AdCreativeAssetType.IMAGE]: { label: 'Image', icon: PhotoIcon },
    [AdCreativeAssetType.DYNAMIC_IMAGE]: { label: 'Image', icon: VideoCameraIcon },
    [AdCreativeAssetType.VIDEO]: { label: 'Video', icon: VideoCameraIcon },
    [AdCreativeAssetType.DYNAMIC_VIDEO]: { label: 'Video', icon: VideoCameraIcon },
    [AdCreativeAssetType.CAROUSEL]: { label: 'Carousel', icon: ViewColumnsIcon },
    [AdCreativeAssetType.MIXED]: { label: 'Mixed', icon: Square3Stack3DIcon },
    [AdCreativeAssetType.ARTICLE]: { label: 'Article', icon: NewspaperIcon },
    [AdCreativeAssetType.AD_INMAIL]: { label: 'Ad In-mail', icon: ChatBubbleBottomCenterIcon },
    [AdCreativeAssetType.POLL]: { label: 'Poll', icon: ChartBarIcon },
    [AdCreativeAssetType.UNKNOWN]: { label: 'Unknown', icon: QueueListIcon }
  };
