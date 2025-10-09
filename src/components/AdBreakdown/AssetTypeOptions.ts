import { DocumentTextIcon, UserPlusIcon } from '@heroicons/react/16/solid';
import {
  BriefcaseIcon,
  CalendarIcon,
  ChartBarIcon,
  ChatBubbleBottomCenterIcon,
  NewspaperIcon,
  PhotoIcon,
  QueueListIcon,
  RectangleStackIcon,
  Square3Stack3DIcon,
  VideoCameraIcon,
  ViewColumnsIcon
} from '@heroicons/react/24/outline';
import React from 'react';
import { AdCreativeAssetType } from '#/packages/ad-creative/types/AdCreative';

export const AssetTypeOptions: Record<AdCreativeAssetType, { label: string; icon: React.FC<any> }> =
  {
    [AdCreativeAssetType.TEXT]: { label: 'Text', icon: NewspaperIcon },
    [AdCreativeAssetType.DOCUMENT]: { label: 'Document', icon: DocumentTextIcon },
    [AdCreativeAssetType.EVENT]: { label: 'Event', icon: CalendarIcon },
    [AdCreativeAssetType.FOLLOW]: { label: 'Follow', icon: UserPlusIcon },
    [AdCreativeAssetType.SPOTLIGHT]: { label: 'Spotlight', icon: PhotoIcon },
    [AdCreativeAssetType.IMAGE]: { label: 'Image', icon: PhotoIcon },
    [AdCreativeAssetType.DYNAMIC_IMAGE]: { label: 'Image', icon: PhotoIcon },
    [AdCreativeAssetType.MULTI_IMAGE]: { label: 'Multi image', icon: PhotoIcon },
    [AdCreativeAssetType.DYNAMIC_CREATIVE]: { label: 'Image', icon: PhotoIcon },
    [AdCreativeAssetType.VIDEO]: { label: 'Video', icon: VideoCameraIcon },
    [AdCreativeAssetType.JOB]: { label: 'Job', icon: BriefcaseIcon },
    [AdCreativeAssetType.DYNAMIC_VIDEO]: { label: 'Video', icon: VideoCameraIcon },
    [AdCreativeAssetType.LIVE_VIDEO]: { label: 'Live video', icon: VideoCameraIcon },
    [AdCreativeAssetType.CAROUSEL]: { label: 'Carousel', icon: ViewColumnsIcon },
    [AdCreativeAssetType.MIXED]: { label: 'Mixed', icon: Square3Stack3DIcon },
    [AdCreativeAssetType.PRODUCT_CATALOG]: { label: 'Product catalog', icon: RectangleStackIcon },
    [AdCreativeAssetType.ARTICLE]: { label: 'Article', icon: NewspaperIcon },
    [AdCreativeAssetType.AD_INMAIL]: { label: 'Ad In-mail', icon: ChatBubbleBottomCenterIcon },
    [AdCreativeAssetType.POLL]: { label: 'Poll', icon: ChartBarIcon },
    [AdCreativeAssetType.UNKNOWN]: { label: 'Unknown', icon: QueueListIcon }
  };
