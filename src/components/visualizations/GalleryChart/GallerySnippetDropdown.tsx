import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import { InformationCircleIcon, Square2StackIcon } from '@heroicons/react/24/outline';
import React, { Key, useState } from 'react';
import { toast } from 'react-toastify';
import { Dropdown, DropdownMenu, classNames } from '#/packages/ui';

enum GallerySnippetDropdownActions {
  VIEW_DETAILS = 'view-details',
  COPY_TO_CLIPBOARD = 'copy-to-clipboard'
}

export const GallerySnippetDropdown: React.FC<{
  size: 'xs' | 'sm' | 'md' | 'lg';
  item: any;
  includeThumbnail: boolean;
  openMedia?: (item: any) => void;
  openData?: (item: any) => void;
  copyGallerySnippetToClipboard: () => Promise<void>;
}> = ({ size, item, includeThumbnail, openMedia, openData, copyGallerySnippetToClipboard }) => {
  const [isOpen, setIsOpen] = useState(false);

  if (size === 'xs' || size === 'sm') {
    return null;
  }

  return (
    <Dropdown
      icon={EllipsisHorizontalIcon}
      color={'secondary'}
      weight={'solid'}
      buttonClassName={classNames(
        'bg-opacity-50 hover:bg-opacity-60 group-hover:opacity-100 opacity-0 h-6 w-6 p-0 flex items-center justify-center absolute top-2 right-2 z-[9999]',
        isOpen && 'opacity-100 bg-opacity-60'
      )}
      buttonProps={{ noBorder: true }}
      size={'xs'}
      open={isOpen}
      onOpenChange={setIsOpen}
    >
      <DropdownMenu
        hiddenKeys={[]}
        items={[
          ...(openMedia || openData
            ? [
                {
                  id: GallerySnippetDropdownActions.VIEW_DETAILS,
                  label: 'View details',
                  icon: InformationCircleIcon,
                  onPress: () => {
                    if (includeThumbnail) {
                      openMedia?.(item);
                    } else {
                      openData?.(item);
                    }
                    setIsOpen(false);
                  }
                }
              ]
            : []),
          {
            id: GallerySnippetDropdownActions.COPY_TO_CLIPBOARD,
            label: 'Copy as image',
            icon: Square2StackIcon,
            onPress: () => {
              toast.promise(copyGallerySnippetToClipboard, {
                pending: 'Copying to clipboard',
                success: 'Copied to clipboard',
                error: 'Failed to copy to clipboard'
              });
              setIsOpen(false);
            }
          }
        ]}
        selectedKeys={[]}
        selectionMode='single'
      />
    </Dropdown>
  );
};
