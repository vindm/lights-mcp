import { EyeIcon } from '@heroicons/react/24/outline';
import { AdCreativeAssetType } from '#/packages/ad-creative/types/AdCreative';
import { GALLERY_CARDS_ORIENTATION } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { FieldGoalDirection, FieldRenderFormat } from '#/packages/model-field';
import { ChartSize } from '../../common/types';
import { GalleryProps } from '../types';

export const data: GalleryProps = {
  columns: [
    {
      name: 'Amount spent',
      renderFormat: FieldRenderFormat.USD,
      propertyName: 'amountSpent',
      goalDirection: FieldGoalDirection.HIGHER
    },
    {
      name: 'Impressions',
      renderFormat: FieldRenderFormat.NUMBER,
      propertyName: 'impressions',
      goalDirection: FieldGoalDirection.HIGHER
    },
    {
      name: 'Clicks',
      renderFormat: FieldRenderFormat.NUMBER,
      propertyName: 'clicks',
      goalDirection: FieldGoalDirection.HIGHER
    }
  ],
  data: [
    {
      id: '1',
      thumbnailUrl: 'https://placehold.co/100x100',
      largeThumbnailUrl: 'https://placehold.co/800x800',
      title: 'Option 1',
      assetType: AdCreativeAssetType.CAROUSEL,
      countAdId: 10,
      metricValues: {
        amountSpent: '100',
        impressions: '1000',
        clicks: '100'
      },
      compareValues: {
        amountSpent: '100',
        impressions: '1000',
        clicks: '100'
      }
    },
    {
      id: '2',
      thumbnailUrl: 'https://placehold.co/100x100',
      largeThumbnailUrl: 'https://placehold.co/800x800',
      title: 'Option 2',
      assetType: AdCreativeAssetType.FOLLOW,
      countAdId: 50,
      metricValues: {
        amountSpent: '200',
        impressions: '2000',
        clicks: '200'
      },
      compareValues: {
        amountSpent: '300',
        impressions: '1000',
        clicks: '100'
      }
    },
    {
      id: '3',
      thumbnailUrl: 'https://placehold.co/100x100',
      largeThumbnailUrl: 'https://placehold.co/800x800',
      title: 'Option 3',
      assetType: AdCreativeAssetType.IMAGE,
      countAdId: 100,
      metricValues: {
        amountSpent: '300',
        impressions: '3000',
        clicks: '300'
      },
      compareValues: {
        amountSpent: '200',
        impressions: '2000',
        clicks: '200'
      }
    },
    {
      id: '3',
      thumbnailUrl: 'https://placehold.co/100x100',
      largeThumbnailUrl: 'https://placehold.co/800x800',
      title: 'Option 3',
      assetType: AdCreativeAssetType.IMAGE,
      countAdId: 100,
      metricValues: {
        amountSpent: '300',
        impressions: '3000',
        clicks: '300'
      },
      compareValues: {
        amountSpent: '200',
        impressions: '2000',
        clicks: '200'
      }
    },
    {
      id: '3',
      thumbnailUrl: 'https://placehold.co/100x100',
      largeThumbnailUrl: 'https://placehold.co/800x800',
      title: 'Option 3',
      assetType: AdCreativeAssetType.IMAGE,
      countAdId: 100,
      metricValues: {
        amountSpent: '300',
        impressions: '3000',
        clicks: '300'
      },
      compareValues: {
        amountSpent: '200',
        impressions: '2000',
        clicks: '200'
      }
    },
    {
      id: '3',
      thumbnailUrl: 'https://placehold.co/100x100',
      largeThumbnailUrl: 'https://placehold.co/800x800',
      title: 'Option 3',
      assetType: AdCreativeAssetType.IMAGE,
      countAdId: 100,
      metricValues: {
        amountSpent: '300',
        impressions: '3000',
        clicks: '300'
      },
      compareValues: {
        amountSpent: '200',
        impressions: '2000',
        clicks: '200'
      }
    },
    {
      id: '3',
      thumbnailUrl: 'https://placehold.co/100x100',
      largeThumbnailUrl: 'https://placehold.co/800x800',
      title: 'Option 3',
      assetType: AdCreativeAssetType.IMAGE,
      countAdId: 100,
      metricValues: {
        amountSpent: '300',
        impressions: '3000',
        clicks: '300'
      },
      compareValues: {
        amountSpent: '200',
        impressions: '2000',
        clicks: '200'
      }
    },
    {
      id: '3',
      thumbnailUrl: 'https://placehold.co/100x100',
      largeThumbnailUrl: 'https://placehold.co/800x800',
      title: 'Option 3',
      assetType: AdCreativeAssetType.IMAGE,
      countAdId: 100,
      metricValues: {
        amountSpent: '300',
        impressions: '3000',
        clicks: '300'
      },
      compareValues: {
        amountSpent: '200',
        impressions: '2000',
        clicks: '200'
      }
    },
    {
      id: '3',
      thumbnailUrl: 'https://placehold.co/100x100',
      largeThumbnailUrl: 'https://placehold.co/800x800',
      title: 'Option 3',
      assetType: AdCreativeAssetType.IMAGE,
      countAdId: 100,
      metricValues: {
        amountSpent: '300',
        impressions: '3000',
        clicks: '300'
      },
      compareValues: {
        amountSpent: '200',
        impressions: '2000',
        clicks: '200'
      }
    },
    {
      id: '3',
      thumbnailUrl: 'https://placehold.co/100x100',
      largeThumbnailUrl: 'https://placehold.co/800x800',
      title: 'Option 3',
      assetType: AdCreativeAssetType.IMAGE,
      countAdId: 100,
      metricValues: {
        amountSpent: '300',
        impressions: '3000',
        clicks: '300'
      },
      compareValues: {
        amountSpent: '200',
        impressions: '2000',
        clicks: '200'
      }
    },
    {
      id: '3',
      thumbnailUrl: 'https://placehold.co/100x100',
      largeThumbnailUrl: 'https://placehold.co/800x800',
      title: 'Option 3',
      assetType: AdCreativeAssetType.IMAGE,
      countAdId: 100,
      metricValues: {
        amountSpent: '300',
        impressions: '3000',
        clicks: '300'
      },
      compareValues: {
        amountSpent: '200',
        impressions: '2000',
        clicks: '200'
      }
    },
    {
      id: '3',
      thumbnailUrl: 'https://placehold.co/100x100',
      largeThumbnailUrl: 'https://placehold.co/800x800',
      title: 'Option 3',
      assetType: AdCreativeAssetType.IMAGE,
      countAdId: 100,
      metricValues: {
        amountSpent: '300',
        impressions: '3000',
        clicks: '300'
      },
      compareValues: {
        amountSpent: '200',
        impressions: '2000',
        clicks: '200'
      }
    },
    {
      id: '3',
      thumbnailUrl: 'https://placehold.co/100x100',
      largeThumbnailUrl: 'https://placehold.co/800x800',
      title: 'Option 3',
      assetType: AdCreativeAssetType.IMAGE,
      countAdId: 100,
      metricValues: {
        amountSpent: '300',
        impressions: '3000',
        clicks: '300'
      },
      compareValues: {
        amountSpent: '200',
        impressions: '2000',
        clicks: '200'
      }
    }
  ],
  opts: {
    includeThumbnail: true,
    showPlaceholder: false,
    itemsPerRow: undefined,
    size: ChartSize.BASE,
    galleryCardsOrientation: GALLERY_CARDS_ORIENTATION.SQUARE,
    currency: 'EUR',
    dropdownItems: (item) => [
      {
        id: 'view',
        label: 'View',
        icon: EyeIcon,
        onClick: () => {
          alert('DROPDOWN CALLED: ' + JSON.stringify(item));
        }
      }
    ]
  }
};
