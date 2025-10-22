import { FC, useRef } from 'react';
import { GALLERY_CARDS_ORIENTATION } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { useElementWidth } from '#/packages/ui/src/hooks/useElementWidth';
import { GalleryProps } from '../types';
import { GalleryContextProvider } from './GalleryContextProvider';
import { GalleryGrid } from './GalleryGrid';
import { GalleryMediaPreviewModal } from './GalleryMediaPreviewModal';
import { GallerySlider } from './GallerySlider';
import { GallerySnippet } from './GallerySnippet';
import { ChartSize } from '../../common/types';

const MAX_ITEM_WIDTH = 250;
const XS_MAX_ITEM_WIDTH = 24;

export const Gallery: FC<GalleryProps> = ({ data, columns, opts }) => {
  const {
    size: sizeProp = ChartSize.BASE,
    itemsPerRow: itemsPerRowProp,
    includeThumbnail = true,
    galleryCardsOrientation = GALLERY_CARDS_ORIENTATION.SQUARE,
    className,
    showPlaceholder = false,
    currency,
    onItemClick,
    dropdownItems,
    Thumbnail
  } = opts || {};

  const galleryLayoutRef = useRef<HTMLDivElement>(null);
  const { width: galleryLayoutWidth } = useElementWidth(galleryLayoutRef);
  const mdSizeSimplified = Boolean(itemsPerRowProp && galleryLayoutWidth / itemsPerRowProp < 160);
  const size = sizeProp === ChartSize.BASE && mdSizeSimplified ? ChartSize.BASE_COMPACT : sizeProp;
  const GalleryLayout = size === ChartSize.SM ? GallerySlider : GalleryGrid;

  const maxItemWidth = size === ChartSize.XS ? XS_MAX_ITEM_WIDTH : MAX_ITEM_WIDTH;

  const _itemsPerRow =
    itemsPerRowProp || Math.max(1, Math.floor(galleryLayoutWidth / maxItemWidth));
  const itemsPerRow = size === ChartSize.XS ? Math.min(_itemsPerRow, 4) : _itemsPerRow;

  return (
    <GalleryContextProvider
      galleryCardsOrientation={galleryCardsOrientation}
      showPlaceholder={showPlaceholder}
      columns={columns}
      currency={currency}
      mdSizeSimplified={mdSizeSimplified}
      size={size}
      Thumbnail={Thumbnail}
    >
      {[ChartSize.BASE, ChartSize.BASE_COMPACT].includes(size) && <GalleryMediaPreviewModal />}

      <GalleryLayout itemsPerRow={itemsPerRow} className={className} ref={galleryLayoutRef}>
        {data?.map((item) => (
          <GallerySnippet
            key={item.id}
            item={item}
            includeThumbnail={includeThumbnail}
            onItemClick={onItemClick}
            dropdownItems={dropdownItems}
          />
        ))}
      </GalleryLayout>
    </GalleryContextProvider>
  );
};
