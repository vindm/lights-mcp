import React, { memo } from 'react';
import { classNames } from '#/packages/ui';
import { ReportItemDropdown } from '#/src/components/Report/ReportItemDropdown';
import { useReportItemActions } from '#/src/components/Report/useReportItemActions';

export const FirstTDDropdown: React.FC<{
  item: any;
  hidden?: boolean;
  focused?: boolean;
  openMedia?: (item: any) => void;
  openData?: (item: any) => void;
  onExclude: () => void;
  onExcludeOthers: () => void;
}> = memo(({ item, hidden = true, focused, openMedia, openData, onExclude, onExcludeOthers }) => {
  const { items, isOpen, setIsOpen } = useReportItemActions({
    item,
    openMedia,
    openData,
    onExclude,
    onExcludeOthers
  });

  return items?.length ? (
    <ReportItemDropdown
      items={items}
      open={isOpen}
      onOpenChange={setIsOpen}
      hidden={hidden}
      buttonClassName={classNames(
        'absolute top-1/2 right-2 -translate-y-1/2 shrink-0  mt-0 mr-0 outline outline-[8px] outline-neutral-50/80',
        focused || isOpen
          ? 'flex opacity-100 group-hover:opacity-100 outline-neutral-50/80'
          : 'group-hover/row:flex group-hover/row:opacity-100 outline-white/80'
      )}
    />
  ) : null;
});
