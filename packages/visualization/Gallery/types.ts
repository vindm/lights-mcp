import { ThumbnailProps } from 'react-pdf';
import { AdCreativeAssetType } from '#/packages/ad-creative/types/AdCreative';
import { GALLERY_CARDS_ORIENTATION } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { IMenuItem } from '#/packages/ui';
import { ChartSize, Column } from '../common/types';

export interface GalleryItem {
  id: string;
  thumbnailUrl: string;
  largeThumbnailUrl: string;
  title: string;
  metricValues: Record<string, string>;
  compareValues?: Record<string, string>;
  countAdId: number;
  assetType?: AdCreativeAssetType;
}

export type MediaPreviewModalContent = {
  title: string;
  content: React.ReactNode;
  thumbnailUrl: string;
};

export interface GalleryContextType {
  galleryCardsOrientation?: GALLERY_CARDS_ORIENTATION;
  showPlaceholder?: boolean;
  columns: Column[];
  currency?: string;
  mdSizeSimplified?: boolean;
  size: ChartSize;

  mediaPreviewModalContent: MediaPreviewModalContent | null;
  setMediaPreviewModalContent: (content: MediaPreviewModalContent | null) => void;

  Thumbnail?: React.ComponentType<ThumbnailProps>;
}

export interface GalleryContextProviderProps
  extends Omit<GalleryContextType, 'setMediaPreviewModalContent' | 'mediaPreviewModalContent'> {
  children: React.ReactNode;
}

export interface GalleryOpts
  extends Omit<
    GalleryContextType,
    | 'size'
    | 'mdSizeSimplified'
    | 'columns'
    | 'mediaPreviewModalContent'
    | 'setMediaPreviewModalContent'
  > {
  /**
   * Gallery size (xs for report thumbnails, sm for report widget in board, md for full report, ChartSize.BASE_COMPACT for full report with small size of cards)
   * @default ChartSize.BASE
   * @type ChartSize
   */
  size: ChartSize;
  /**
   * Items per row in gallery
   * @default 3
   * @type number
   */
  itemsPerRow?: number;
  /**
   * Class name
   * @default ''
   * @type string
   */
  className?: string;
  /**
   * Include thumbnail
   * @default true
   * @type boolean
   */
  includeThumbnail?: boolean;

  onItemClick?: (item: GalleryItem) => void;
  dropdownItems?: (item: GalleryItem) => IMenuItem[];
}

export interface GalleryProps {
  data: GalleryItem[];
  columns: Column[];
  opts?: GalleryOpts;
}

export interface GalleryGridProps {
  children: React.ReactNode;
  itemsPerRow: number;
  className?: string;
  ref: React.RefObject<HTMLDivElement | null>;
}

export interface GallerySliderProps {
  children: React.ReactNode;
  className?: string;
  ref: React.RefObject<HTMLDivElement | null>;
}

export interface GallerySnippetTextPreviewProps {
  title: string;
  item: GalleryItem;
  showPlaceholder: boolean;
  onClick?: (item: GalleryItem) => void;
}

export interface GallerySnippetTextPreviewContentProps {
  showPlaceholder: boolean;
  title: string;
}

export interface GallerySnippetProps {
  item: GalleryItem;
  includeThumbnail?: boolean;
  onItemClick?: (item: GalleryItem) => void;
  dropdownItems?: (item: GalleryItem) => IMenuItem[];
}

export interface GallerySnippetMediaPreviewProps {
  item: GalleryItem;
  onClick?: (item: GalleryItem) => void;
}

export interface GallerySnippetInfoProps {
  item: GalleryItem;
  onClick?: (item: GalleryItem) => void;
}
