import React, { memo } from 'react';
import { classNames } from '#/packages/ui';
import { GallerySnippetInfo } from './GallerySnippetInfo';
import { GallerySnippetMediaPreview } from './GallerySnippetMediaPreview';
import { GallerySnippetTextPreview } from './GallerySnippetTextPreview';
import { ChartSize } from '../../common/types';
import { GallerySnippetProps } from '../types';
import { GallerySnippetDropdown } from './GallerySnippetDropdown';
import { useGalleryContext } from '../hooks/useGalleryContext';

export const GallerySnippet: React.FC<GallerySnippetProps> = memo((props) => {
  const { item, includeThumbnail, onItemClick, dropdownItems } = props;
  const { size, setMediaPreviewModalContent } = useGalleryContext();

  const handleClick = () => {
    if (onItemClick) {
      return onItemClick(item);
    } else if (size === ChartSize.BASE || size === ChartSize.BASE_COMPACT) {
      return setMediaPreviewModalContent({
        title: item.title,
        content: <GallerySnippetInfo item={item} />,
        thumbnailUrl: item.largeThumbnailUrl
      });
    }
  };

  return (
    <div
      className={classNames('relative group', {
        'first:ml-4 last:mr-0': size === ChartSize.SM
      })}
    >
      {(size === ChartSize.BASE || size === ChartSize.BASE_COMPACT) && (
        <GallerySnippetDropdown actions={[]} items={dropdownItems?.(item)} />
      )}
      <div
        className={classNames(
          'rounded transition-all ease-in flex flex-col overflow-hidden group relative top-0 left-0 cursor-default',
          {
            'border border-neutral-100':
              size === ChartSize.BASE || size === ChartSize.SM || size === ChartSize.BASE_COMPACT,
            'hover:bg-neutral-50 cursor-pointer':
              size === ChartSize.BASE || size === ChartSize.BASE_COMPACT,
            'mb-2': size === ChartSize.SM
          }
        )}
      >
        {includeThumbnail ? (
          <GallerySnippetMediaPreview item={item} onClick={handleClick} />
        ) : (
          <GallerySnippetTextPreview
            item={item}
            title={item.title}
            showPlaceholder={false}
            onClick={handleClick}
          />
        )}

        {size !== ChartSize.XS && <GallerySnippetInfo item={item} onClick={handleClick} />}
      </div>
    </div>
  );
});
