import React from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { classNames } from '#/packages/ui';
import { GallerySnippetInfo } from '#/src/components/visualizations/GalleryChart/GallerySnippetInfo';
import { GallerySnippetMediaPreview } from '#/src/components/visualizations/GalleryChart/GallerySnippetMediaPreview';
import { GallerySnippetTextPreview } from '#/src/components/visualizations/GalleryChart/GallerySnippetTextPreview';

export const GallerySnippet = (props) => {
  const {
    item,
    xKey,
    size = 'lg',
    includeThumbnail,
    showPlaceholder,
    selectedColumns,
    colorScale,
    parentHeight,
    adsAccounts,
    openMedia,
    openData
  } = props;

  const bottomHeight = 16 + 16 + 8 + 18 * selectedColumns.length;
  const width = parentHeight - bottomHeight - 16 - 14;

  return (
    <div
      className={classNames('rounded transition-all ease-in flex flex-col', 'overflow-hidden', {
        'opacity-80 hover:opacity-100 hover:scale-[1.05]': size === 'xs',
        'h-fit mt-4 first:ml-4 last:mr-4 min-w-[170px]': size === 'sm',
        'border border-neutral-100 hover:bg-neutral-50': size === 'md'
      })}
      style={size === 'sm' ? { width: `${width}px` } : {}}
    >
      {includeThumbnail ? (
        <GallerySnippetMediaPreview
          size={size}
          item={item}
          xKey={xKey}
          width={width}
          showPlaceholder={showPlaceholder}
          openMedia={openMedia}
        />
      ) : (
        <GallerySnippetTextPreview
          size={size}
          item={item}
          xKey={xKey}
          width={width}
          adsAccounts={adsAccounts}
          showPlaceholder={showPlaceholder}
          openData={openData}
        />
      )}

      {size === 'xs' ? null : (
        <GallerySnippetInfo
          adsAccounts={adsAccounts}
          size={size}
          item={item}
          openData={openData}
          showPlaceholder={showPlaceholder}
          xKey={xKey}
          selectedColumns={selectedColumns}
          colorScale={colorScale}
        />
      )}
    </div>
  );
};
