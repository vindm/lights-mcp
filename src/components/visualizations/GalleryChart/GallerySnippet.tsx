import React, { memo, useCallback } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { GALLERY_CARDS_ORIENTATION } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { AxisAssignment } from '#/packages/model/types/AdBreakdownModel';
import { ModelFieldsMap } from '#/packages/model-field';
import { classNames } from '#/packages/ui';
import { GallerySnippetInfo } from '#/src/components/visualizations/GalleryChart/GallerySnippetInfo';
import { GallerySnippetMediaPreview } from '#/src/components/visualizations/GalleryChart/GallerySnippetMediaPreview';
import { GallerySnippetTextPreview } from '#/src/components/visualizations/GalleryChart/GallerySnippetTextPreview';
import { buildDataAxisKey } from '#/src/components/visualizations/utils';
import { GallerySnippetDropdown } from './GallerySnippetDropdown';
import { useCopyGallerySnippetToClipboard } from './useCopyGallerySnippetToClipboard';

interface GallerySnippetProps {
  item: any;
  xKeys: string[];
  size: 'xs' | 'sm' | 'md' | 'lg';
  adsAccounts?: AdsAccount[];
  includeThumbnail: boolean;
  showPlaceholder: boolean;
  selectedColumns: string[];
  colorScale: string[];
  parentHeight: number;
  openMedia?: (item: any) => void;
  openData?: (item: any) => void;
  onExclude: (key: string, value: any) => void;
  isStatic?: boolean;
  focused?: boolean;
  setFocusedAxisKey: (axis: AxisAssignment, value: any) => void;
  galleryCardsOrientation?: GALLERY_CARDS_ORIENTATION;
  currency?: string;
  adsAccountIds: AdsAccount['id'][];
  focusedExternally?: boolean;
  modelFieldsMap: ModelFieldsMap;
}

export const GallerySnippet: React.FC<GallerySnippetProps> = memo((props) => {
  const {
    item,
    xKeys,
    focused,
    size = 'lg',
    isStatic,
    includeThumbnail,
    showPlaceholder = false,
    selectedColumns,
    colorScale,
    parentHeight,
    adsAccounts,
    openMedia,
    openData,
    onExclude,
    galleryCardsOrientation,
    setFocusedAxisKey,
    currency,
    adsAccountIds,
    focusedExternally,
    modelFieldsMap
  } = props;

  const { gallerySnippetRef, copyGallerySnippetToClipboard } = useCopyGallerySnippetToClipboard({
    largeThumbnailUrl: item.largeThumbnailUrl || item.thumbnailUrl
  });

  const bottomHeight = 16 + 16 + 8 + 18 * selectedColumns?.length;
  const width = parentHeight - bottomHeight - 16 - 14;

  const handleExclude = useCallback((item) => onExclude(xKeys, item), [xKeys, onExclude]);

  return (
    <div
      className={classNames('relative group', {
        'first:ml-4 last:mr-0': size === 'sm'
      })}
      onPointerEnter={() => {
        setFocusedAxisKey?.(AxisAssignment.SERIES, buildDataAxisKey(item, xKeys));
      }}
      onPointerLeave={() => {
        setFocusedAxisKey?.(AxisAssignment.SERIES, null);
      }}
    >
      {isStatic || size === 'xs' || size === 'sm' ? null : (
        <GallerySnippetDropdown
          size={size}
          item={item}
          includeThumbnail={includeThumbnail}
          openMedia={openMedia}
          openData={openData}
          onExclude={handleExclude}
          copyGallerySnippetToClipboard={copyGallerySnippetToClipboard}
        />
      )}
      <div
        className={classNames(
          'rounded transition-all ease-in flex flex-col overflow-hidden group relative top-0 left-0',
          {
            'h-fit mt-4 min-w-[170px]': size === 'sm',
            'border border-neutral-100 hover:bg-neutral-50': size === 'md' || size === 'sm',
            'border-b-0': size === 'sm'
          }
        )}
        style={size === 'sm' ? { width: `${width}px` } : {}}
        ref={gallerySnippetRef}
      >
        {includeThumbnail ? (
          <GallerySnippetMediaPreview
            size={size}
            item={item}
            xKeys={xKeys}
            width={width}
            showPlaceholder={showPlaceholder}
            openMedia={openMedia}
            galleryCardsOrientation={galleryCardsOrientation}
          />
        ) : (
          <GallerySnippetTextPreview
            size={size}
            item={item}
            xKeys={xKeys}
            width={width}
            adsAccounts={adsAccounts}
            showPlaceholder={showPlaceholder}
            openData={openData}
          />
        )}

        {size === 'xs' ? null : (
          <GallerySnippetInfo
            size={size}
            item={item}
            selectedColumns={selectedColumns}
            focused={focused}
            openData={openData}
            showPlaceholder={showPlaceholder}
            xKeys={xKeys}
            currency={currency}
            adsAccounts={adsAccounts}
            adsAccountIds={adsAccountIds}
            modelFieldsMap={modelFieldsMap}
            focusedExternally={focusedExternally}
            colorScale={colorScale}
            setFocusedAxisKey={setFocusedAxisKey}
          />
        )}
      </div>
    </div>
  );
});
