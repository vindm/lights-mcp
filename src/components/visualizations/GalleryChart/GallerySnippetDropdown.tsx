import React, { memo, useCallback } from 'react';
import { toast } from 'react-toastify';
import { classNames } from '#/packages/ui';
import { ReportItemDropdown } from '#/src/components/Report/ReportItemDropdown';
import { useReportItemActions } from '#/src/components/Report/useReportItemActions';

export const GallerySnippetDropdown: React.FC<{
  item: any;
  openMedia?: (item: any) => void;
  openData?: (item: any) => void;
  onExclude: (item: any) => void;
  copyGallerySnippetToClipboard: () => Promise<void>;
}> = memo(({ item, openMedia, openData, copyGallerySnippetToClipboard, onExclude }) => {
  const { items, isOpen, setIsOpen } = useReportItemActions({
    item,
    openMedia,
    openData,
    onExclude,
    onCopyToClipboard: useCallback(() => {
      toast.promise(copyGallerySnippetToClipboard, {
        pending: 'Copying to clipboard',
        success: 'Copied to clipboard',
        error: 'Failed to copy to clipboard'
      });
    }, [copyGallerySnippetToClipboard])
  });

  return items?.length ? (
    <ReportItemDropdown
      items={items}
      open={isOpen}
      onOpenChange={setIsOpen}
      color={'neutral'}
      buttonProps={{ noBorder: true }}
      containerClassName={classNames('absolute top-2 right-2 z-[9999]', isOpen && 'bg-opacity-100')}
    />
  ) : null;
});
