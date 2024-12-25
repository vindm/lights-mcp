import React, { useCallback } from 'react';
import { toast } from 'react-toastify';
import { classNames } from '#/packages/ui';
import { ReportItemDropdown } from '#/src/components/Report/ReportItemDropdown';
import { useReportItemActions } from '#/src/components/Report/useReportItemActions';

export const LineChartItemDropdown: React.FC<{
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
      color={'neutral'}
      buttonProps={{ noBorder: true }}
      buttonClassName={classNames('absolute top-2 right-2 z-[9999]', isOpen && 'bg-opacity-100')}
    />
  ) : null;
};
