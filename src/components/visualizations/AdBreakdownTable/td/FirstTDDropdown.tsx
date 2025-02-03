import React from 'react';
import { classNames } from '#/packages/ui';
import { ReportItemDropdown } from '#/src/components/Report/ReportItemDropdown';
import { useReportItemActions } from '#/src/components/Report/useReportItemActions';

export const FirstTDDropdown: React.FC<{
  item: any;
  openMedia?: (item: any) => void;
  openData?: (item: any) => void;
  onExclude: () => void;
}> = ({ item, openMedia, openData, onExclude }) => {
  const { items, isOpen, setIsOpen } = useReportItemActions({
    item,
    openMedia,
    openData,
    onExclude
  });

  return items?.length ? (
    <ReportItemDropdown
      items={items}
      open={isOpen}
      onOpenChange={setIsOpen}
      hidden
      buttonClassName={classNames('hidden group-hover:flex', isOpen ? 'flex' : '')}
    />
  ) : null;
};
