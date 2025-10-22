import { FC, createContext, useState } from 'react';
import { GALLERY_CARDS_ORIENTATION } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { ChartSize } from '../../common/types';
import {
  GalleryContextProviderProps,
  GalleryContextType,
  MediaPreviewModalContent
} from '../types';

export const GalleryContext = createContext<GalleryContextType>({
  galleryCardsOrientation: GALLERY_CARDS_ORIENTATION.SQUARE,
  showPlaceholder: false,
  columns: [],
  currency: 'USD',
  mdSizeSimplified: false,
  size: ChartSize.BASE,
  mediaPreviewModalContent: null,
  setMediaPreviewModalContent: () => {
    return;
  },
  Thumbnail: undefined
});

export const GalleryContextProvider: FC<GalleryContextProviderProps> = ({ children, ...props }) => {
  const [mediaPreviewModalContent, setMediaPreviewModalContent] =
    useState<MediaPreviewModalContent | null>(null);

  return (
    <GalleryContext.Provider
      value={{ ...props, mediaPreviewModalContent, setMediaPreviewModalContent }}
    >
      {children}
    </GalleryContext.Provider>
  );
};
